// path: prisma/seed-sandbox.ts
// Adds mock sandbox (practice) questions, 5 per subject. Safe to re-run.
import { PrismaClient } from "@prisma/client";

type MCQ = {
  prompt: string;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
};

const SUBJECT_META: Record<string, { name: string }> = {
  BIO: { name: "Biology" },
  CHE: { name: "Chemistry" },
  ECO: { name: "Economics" },
  GOV: { name: "Government" },
  CIV: { name: "Civic Education" },
  PHY: { name: "Physics" },
  MTH: { name: "Mathematics" },
  ENG: { name: "English Language" },
};

const sandboxQuestions: Record<string, MCQ[]> = {
  ENG: [
    { prompt: "Choose the word opposite in meaning to 'ancient'.", options: ["Old", "Modern", "Historic", "Aged"], answerIndex: 1 },
    { prompt: "She ______ to school every day.", options: ["go", "going", "goes", "gone"], answerIndex: 2 },
    { prompt: "Which of these is a noun?", options: ["Quickly", "Happiness", "Beautiful", "Run"], answerIndex: 1 },
    { prompt: "Choose the word nearest in meaning to 'happy'.", options: ["Sad", "Angry", "Joyful", "Tired"], answerIndex: 2 },
    { prompt: "The plural of 'child' is:", options: ["Childs", "Childes", "Children", "Childrens"], answerIndex: 2 },
  ],
  MTH: [
    { prompt: "What is 12 + 8?", options: ["18", "20", "22", "24"], answerIndex: 1 },
    { prompt: "What is 7 × 6?", options: ["36", "42", "48", "49"], answerIndex: 1 },
    { prompt: "Solve for x: 2x = 14.", options: ["5", "6", "7", "8"], answerIndex: 2 },
    { prompt: "What is 25% of 200?", options: ["25", "40", "50", "75"], answerIndex: 2 },
    { prompt: "What is the square root of 81?", options: ["7", "8", "9", "10"], answerIndex: 2 },
  ],
  CHE: [
    { prompt: "The chemical symbol for water is:", options: ["H2O", "CO2", "O2", "NaCl"], answerIndex: 0 },
    { prompt: "Which of these is a noble gas?", options: ["Oxygen", "Nitrogen", "Helium", "Hydrogen"], answerIndex: 2 },
    { prompt: "The symbol for sodium is:", options: ["S", "So", "Sd", "Na"], answerIndex: 3 },
    { prompt: "The pH of a neutral solution is:", options: ["0", "7", "10", "14"], answerIndex: 1 },
    { prompt: "Which state of matter has a definite volume but no definite shape?", options: ["Solid", "Liquid", "Gas", "Plasma"], answerIndex: 1 },
  ],
  BIO: [
    { prompt: "The powerhouse of the cell is the:", options: ["Nucleus", "Ribosome", "Mitochondrion", "Vacuole"], answerIndex: 2 },
    { prompt: "Which gas do plants absorb for photosynthesis?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], answerIndex: 1 },
    { prompt: "The basic unit of life is the:", options: ["Tissue", "Organ", "Cell", "Organism"], answerIndex: 2 },
    { prompt: "Which blood cells fight infection?", options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"], answerIndex: 1 },
    { prompt: "Humans breathe out mainly:", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Helium"], answerIndex: 1 },
  ],
  PHY: [
    { prompt: "The SI unit of force is the:", options: ["Joule", "Watt", "Newton", "Pascal"], answerIndex: 2 },
    { prompt: "Speed is calculated as:", options: ["Distance × time", "Distance ÷ time", "Time ÷ distance", "Mass × acceleration"], answerIndex: 1 },
    { prompt: "Which of these is a vector quantity?", options: ["Mass", "Speed", "Velocity", "Time"], answerIndex: 2 },
    { prompt: "The SI unit of electric current is the:", options: ["Volt", "Ohm", "Ampere", "Coulomb"], answerIndex: 2 },
    { prompt: "Sound cannot travel through:", options: ["Air", "Water", "Steel", "A vacuum"], answerIndex: 3 },
  ],
  CIV: [
    { prompt: "A citizen is a person who:", options: ["Visits a country", "Belongs legally to a country", "Works abroad only", "Has no nationality"], answerIndex: 1 },
    { prompt: "Voting in an election is an example of a citizen's:", options: ["Right only", "Duty only", "Right and duty", "Punishment"], answerIndex: 2 },
    { prompt: "Paying taxes is a ______ of every citizen.", options: ["Privilege", "Responsibility", "Choice", "Reward"], answerIndex: 1 },
    { prompt: "Which of these is a fundamental human right?", options: ["Right to life", "Right to avoid taxes", "Right to break laws", "Right to ignore courts"], answerIndex: 0 },
    { prompt: "Democracy is government by:", options: ["The military", "The people", "A king", "A single party only"], answerIndex: 1 },
  ],
  ECO: [
    { prompt: "Economics is mainly the study of:", options: ["Rocks", "Scarcity and choice", "Stars", "Plants"], answerIndex: 1 },
    { prompt: "When demand rises and supply stays the same, price usually:", options: ["Falls", "Stays the same", "Rises", "Disappears"], answerIndex: 2 },
    { prompt: "The money paid for the use of land is called:", options: ["Wage", "Interest", "Rent", "Profit"], answerIndex: 2 },
    { prompt: "Which of these is a factor of production?", options: ["Labour", "Inflation", "Tax", "Budget"], answerIndex: 0 },
    { prompt: "The next best alternative given up when making a choice is the:", options: ["Scale of preference", "Opportunity cost", "Marginal cost", "Sunk cost"], answerIndex: 1 },
  ],
  GOV: [
    { prompt: "The three arms of government are the executive, legislature and:", options: ["Police", "Army", "Judiciary", "Civil service"], answerIndex: 2 },
    { prompt: "The legislature is responsible for:", options: ["Making laws", "Interpreting laws", "Enforcing laws", "Collecting tax"], answerIndex: 0 },
    { prompt: "A government headed by a president who is also head of state is called:", options: ["Monarchy", "Presidential system", "Theocracy", "Oligarchy"], answerIndex: 1 },
    { prompt: "The judiciary is responsible for:", options: ["Making laws", "Executing laws", "Interpreting laws", "Printing money"], answerIndex: 2 },
    { prompt: "A written set of fundamental rules of a country is the:", options: ["Constitution", "Manifesto", "Bill", "Decree"], answerIndex: 0 },
  ],
};

const prisma = new PrismaClient();

function dbHost() {
  try {
    return new URL(process.env.DATABASE_URL ?? "").host;
  } catch {
    return "(unknown)";
  }
}

async function main() {
  console.log(`Database host: ${dbHost()}`);

  let totalCreated = 0;
  let totalSkipped = 0;

  for (const [code, questions] of Object.entries(sandboxQuestions)) {
    const name = SUBJECT_META[code]?.name ?? code;
    const subject = await prisma.subject.upsert({
      where: { code },
      update: {},
      create: { code, name, defaultMinutes: 25 },
    });

    const existing = await prisma.question.findMany({
      where: { subjectId: subject.id, isSandbox: true },
      select: { prompt: true },
    });
    const existingSet = new Set(existing.map((q) => q.prompt));

    let created = 0;
    let skipped = 0;
    for (const q of questions) {
      if (existingSet.has(q.prompt)) {
        skipped++;
        continue;
      }
      await prisma.question.create({
        data: {
          subjectId: subject.id,
          prompt: q.prompt,
          options: [...q.options],
          answerIndex: q.answerIndex,
          isSandbox: true,
        },
      });
      created++;
    }

    totalCreated += created;
    totalSkipped += skipped;
    console.log(`Subject ${subject.name} (${code}): +${created} sandbox created, ${skipped} skipped.`);
  }

  console.log(`\nDone. Total created: ${totalCreated}, total skipped: ${totalSkipped}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
