// path: prisma/clear-questions.ts
// Deletes all questions plus exam history (answers, attempts, sessions).
// Keeps admin users, students and subjects. Dry run unless --yes is passed.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function dbHost() {
  try {
    return new URL(process.env.DATABASE_URL ?? "").host;
  } catch {
    return "(unknown)";
  }
}

async function counts() {
  const [questions, answers, attempts, sessions] = await Promise.all([
    prisma.question.count(),
    prisma.answer.count(),
    prisma.subjectAttempt.count(),
    prisma.examSession.count()
  ]);
  return { questions, answers, attempts, sessions };
}

async function main() {
  const confirmed = process.argv.includes("--yes");

  console.log(`Database host: ${dbHost()}`);
  console.log("Before:", await counts());

  if (!confirmed) {
    console.log("Dry run. Re-run with --yes to delete the rows above.");
    return;
  }

  await prisma.$transaction([
    prisma.answer.deleteMany(),
    prisma.subjectAttempt.deleteMany(),
    prisma.examSession.deleteMany(),
    prisma.question.deleteMany()
  ]);

  console.log("After:", await counts());
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
