// path: prisma/remove-subjects.ts
// Deletes the named subjects and, via cascade, their questions and attempts.
// Usage: tsx prisma/remove-subjects.ts "Biology" "Civic Education" [--yes]
// Dry run unless --yes is passed. Matches names case-insensitively.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function dbHost() {
  try {
    return new URL(process.env.DATABASE_URL ?? "").host;
  } catch {
    return "(unknown)";
  }
}

async function main() {
  const args = process.argv.slice(2);
  const confirmed = args.includes("--yes");
  const names = args.filter((a) => !a.startsWith("--"));

  if (names.length === 0) {
    throw new Error('Pass at least one subject name, e.g. "Biology"');
  }

  console.log(`Database host: ${dbHost()}`);

  const subjects = await prisma.subject.findMany({
    where: { OR: names.map((name) => ({ name: { equals: name, mode: "insensitive" as const } })) },
    include: { _count: { select: { questions: true, subjectAttempts: true } } }
  });

  for (const name of names) {
    if (!subjects.some((s) => s.name.toLowerCase() === name.toLowerCase())) {
      console.log(`Not found: ${name}`);
    }
  }

  console.table(
    subjects.map((s) => ({
      name: s.name,
      code: s.code,
      questions: s._count.questions,
      attempts: s._count.subjectAttempts
    }))
  );

  if (!confirmed) {
    console.log("Dry run. Re-run with --yes to delete the subjects above.");
    return;
  }

  const { count } = await prisma.subject.deleteMany({
    where: { id: { in: subjects.map((s) => s.id) } }
  });
  console.log(`Deleted ${count} subject(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
