// path: src/controllers/progress.controller.ts
import type { Request, Response } from "express";
import { prisma } from "../db.js";
import { getSandboxMode } from "../utils/settings.js";

export async function getProgress(req: Request, res: Response) {
  const studentId = req.user!.sub;
  const isSandbox = await getSandboxMode();
  const session = await prisma.examSession.findFirst({
    where: { studentId, isSandbox },
    orderBy: { createdAt: "desc" },
    include: {
      subjectAttempts: {
        include: { answers: true, subject: true },
      },
    },
  });
  if (!session) return res.json({ sessionId: null, progress: [] });
  // Real paper results are hidden during sandbox practice runs.
  const theoryScores = isSandbox
    ? []
    : await prisma.theoryScore.findMany({ where: { studentId } });
  const theoryBySubject = new Map(theoryScores.map((t) => [t.subjectId, t.score]));
  // compute answered counts
  const progress = session.subjectAttempts.map((a) => ({
    subjectId: a.subjectId,
    subjectName: a.subject.name,
    answered: a.answers.filter(
      (x) => x.selectedIndex !== null && x.selectedIndex !== undefined
    ).length,
    total: a.answers.length,
    startedAt: a.startedAt,
    endedAt: a.endedAt,
    durationMin: a.durationMin,
    score: a.score ?? null,
    theoryScore: theoryBySubject.get(a.subjectId) ?? null,
    theoryMaxScore: a.subject.theoryMaxScore,
  }));
  res.json({ sessionId: session.id, progress });
}
