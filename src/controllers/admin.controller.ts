// path: src/controllers/admin.controller.ts
import type { Request, Response } from "express";
import { prisma } from "../db.js";
import argon2 from "argon2";
import { Category, Prisma } from "@prisma/client";
import { getSandboxMode, setSandboxMode } from "../utils/settings.js";
import { subjectCodesFor } from "../utils/subjects.js";
import { roundScore, sumScores, validateTheoryScore } from "../utils/theory.js";

export async function createAdmin(req: Request, res: Response) {
  const { email, password } = req.body;
  const hashed = await argon2.hash(password);
  const admin = await prisma.adminUser.create({
    data: { email, password: hashed },
  });
  res.status(201).json({ id: admin.id, email: admin.email });
}

export async function createStudent(req: Request, res: Response) {
  const { firstName, lastName, category, password } = req.body;
  const username = `${firstName}.${lastName}`.toLowerCase();
  const hashed = await argon2.hash(password);
  const student = await prisma.student.create({
    data: { firstName, lastName, category, username, password: hashed },
  });
  res.status(201).json(student);
}

export async function deleteStudent(req: Request, res: Response) {
  const { id } = req.params;
  await prisma.student.delete({ where: { id } });
  res.status(204).send();
}

export async function listStudents(req: Request, res: Response) {
  const { sortBy = "createdAt", order = "desc", category } = req.query as any;
  const where: Prisma.StudentWhereInput = category
    ? { category: category }
    : {};
  const students = await prisma.student.findMany({
    where,
    orderBy: [{ [sortBy]: order === "asc" ? "asc" : "desc" }],
    include: {
      sessions: {
        where: { isSandbox: false },
        include: {
          subjectAttempts: { include: { answers: true, subject: true } },
        },
      },
      theoryScores: { include: { subject: true } },
    },
  });
  res.json(students);
}

export async function upsertSubject(req: Request, res: Response) {
  const { name, code, defaultMinutes = 25, theoryMaxScore } = req.body;
  if (theoryMaxScore !== undefined && theoryMaxScore !== null && !isPositiveInt(theoryMaxScore)) {
    return res.status(400).json({ error: "`theoryMaxScore` must be a positive integer" });
  }
  const s = await prisma.subject.upsert({
    where: { code },
    create: { name, code, defaultMinutes, theoryMaxScore },
    update: { name, defaultMinutes, theoryMaxScore },
  });
  res.status(201).json(s);
}

export async function addQuestion(req: Request, res: Response) {
  const { subjectId } = req.params;
  const { prompt, options, answerIndex, isSandbox = false } = req.body;
  const q = await prisma.question.create({
    data: { subjectId, prompt, options, answerIndex, isSandbox },
  });
  res.status(201).json(q);
}

export async function listQuestions(req: Request, res: Response) {
  const { subjectId } = req.params;
  const questions = await prisma.question.findMany({ where: { subjectId } });
  res.json(questions);
}

export async function setSubjectDuration(req: Request, res: Response) {
  const { subjectId } = req.params;
  const { minutes } = req.body;
  const s = await prisma.subject.update({
    where: { id: subjectId },
    data: { defaultMinutes: minutes },
  });
  res.json(s);
}

export async function leaderboard(_req: Request, res: Response) {
  // Compute totals for latest sessions
  const students = await prisma.student.findMany({
    include: {
      sessions: {
        where: { isSandbox: false },
        orderBy: { createdAt: "desc" },
        take: 1,
        include: { subjectAttempts: true },
      },
      theoryScores: true,
    },
  });
  const data = students
    .map((s) => {
      const session = s.sessions[0];
      const mcqTotal = session ? sumScores(session.subjectAttempts) : 0;
      const theoryTotal = sumScores(s.theoryScores);
      return { student: s, mcqTotal, theoryTotal, total: roundScore(mcqTotal + theoryTotal) };
    })
    .sort((a, b) => b.total - a.total);
  res.json(data);
}

export async function resetSession(req: Request, res: Response) {
  const { studentId } = req.params;
  await prisma.examSession.deleteMany({ where: { studentId } });
  res.json({ ok: true });
}

export async function getSandboxModeSetting(_req: Request, res: Response) {
  res.json({ sandboxMode: await getSandboxMode() });
}

export async function updateSandboxMode(req: Request, res: Response) {
  const { enabled } = req.body ?? {};
  if (typeof enabled !== "boolean") {
    return res.status(400).json({ error: "`enabled` must be a boolean" });
  }
  res.json({ sandboxMode: await setSandboxMode(enabled) });
}

function isPositiveInt(n: unknown): n is number {
  return typeof n === "number" && Number.isInteger(n) && n > 0;
}

export async function setTheoryMaxScore(req: Request, res: Response) {
  const { subjectId } = req.params;
  const { maxScore } = req.body ?? {};
  if (!isPositiveInt(maxScore)) {
    return res.status(400).json({ error: "`maxScore` must be a positive integer" });
  }
  const subject = await prisma.subject.findUnique({ where: { id: subjectId } });
  if (!subject) return res.status(404).json({ error: "Subject not found" });
  const exceeding = await prisma.theoryScore.count({ where: { subjectId, score: { gt: maxScore } } });
  if (exceeding > 0) {
    return res.status(400).json({
      error: `${exceeding} recorded score(s) exceed ${maxScore}; fix them before lowering the max`,
    });
  }
  const s = await prisma.subject.update({ where: { id: subjectId }, data: { theoryMaxScore: maxScore } });
  res.json(s);
}

type StudentLite = { id: string; category: Category };

function checkTheoryEntry(
  student: StudentLite | undefined | null,
  subject: { code: string; theoryMaxScore: number | null },
  score: unknown
): string | null {
  if (!student) return "Student not found";
  if (!subjectCodesFor(student.category).includes(subject.code)) {
    return `Subject ${subject.code} is not assigned to ${student.category} students`;
  }
  return validateTheoryScore(score, subject.theoryMaxScore);
}

export async function upsertTheoryScore(req: Request, res: Response) {
  const { studentId, subjectId } = req.params;
  const { score } = req.body ?? {};
  const [student, subject] = await Promise.all([
    prisma.student.findUnique({ where: { id: studentId }, select: { id: true, category: true } }),
    prisma.subject.findUnique({ where: { id: subjectId } }),
  ]);
  if (!student) return res.status(404).json({ error: "Student not found" });
  if (!subject) return res.status(404).json({ error: "Subject not found" });
  const error = checkTheoryEntry(student, subject, score);
  if (error) return res.status(400).json({ error });
  const value = roundScore(score);
  const recordedBy = req.user!.sub;
  const row = await prisma.theoryScore.upsert({
    where: { studentId_subjectId: { studentId, subjectId } },
    create: { studentId, subjectId, score: value, recordedBy },
    update: { score: value, recordedBy },
  });
  res.json(row);
}

export async function bulkUpsertTheoryScores(req: Request, res: Response) {
  const { subjectId } = req.params;
  const { scores } = req.body ?? {};
  if (!Array.isArray(scores) || scores.length === 0) {
    return res.status(400).json({ error: "`scores` must be a non-empty array of { studentId, score }" });
  }
  const subject = await prisma.subject.findUnique({ where: { id: subjectId } });
  if (!subject) return res.status(404).json({ error: "Subject not found" });

  const ids = scores.map((e: any) => e?.studentId).filter((id: unknown) => typeof id === "string");
  const students = await prisma.student.findMany({
    where: { id: { in: ids } },
    select: { id: true, category: true },
  });
  const byId = new Map(students.map((s) => [s.id, s]));

  const seen = new Set<string>();
  const errors: { index: number; studentId: unknown; error: string }[] = [];
  scores.forEach((entry: any, index: number) => {
    const studentId = entry?.studentId;
    if (typeof studentId !== "string") {
      errors.push({ index, studentId, error: "`studentId` is required" });
      return;
    }
    if (seen.has(studentId)) {
      errors.push({ index, studentId, error: "Duplicate studentId in request" });
      return;
    }
    seen.add(studentId);
    const error = checkTheoryEntry(byId.get(studentId), subject, entry.score);
    if (error) errors.push({ index, studentId, error });
  });
  if (errors.length) return res.status(400).json({ error: "Validation failed; nothing saved", errors });

  const recordedBy = req.user!.sub;
  const rows = await prisma.$transaction(
    scores.map(({ studentId, score }: { studentId: string; score: number }) => {
      const value = roundScore(score);
      return prisma.theoryScore.upsert({
        where: { studentId_subjectId: { studentId, subjectId } },
        create: { studentId, subjectId, score: value, recordedBy },
        update: { score: value, recordedBy },
      });
    })
  );
  res.json({ saved: rows.length, scores: rows });
}

export async function listTheoryScores(req: Request, res: Response) {
  const { subjectId } = req.params;
  const subject = await prisma.subject.findUnique({ where: { id: subjectId } });
  if (!subject) return res.status(404).json({ error: "Subject not found" });
  const scores = await prisma.theoryScore.findMany({
    where: { subjectId },
    include: {
      student: { select: { id: true, firstName: true, lastName: true, username: true, category: true } },
    },
    orderBy: [{ student: { lastName: "asc" } }, { student: { firstName: "asc" } }],
  });
  res.json({ subject, scores });
}

export async function deleteTheoryScore(req: Request, res: Response) {
  const { studentId, subjectId } = req.params;
  const { count } = await prisma.theoryScore.deleteMany({ where: { studentId, subjectId } });
  if (count === 0) return res.status(404).json({ error: "Theory score not found" });
  res.status(204).send();
}
