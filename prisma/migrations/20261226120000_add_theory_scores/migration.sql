-- AlterTable
ALTER TABLE "Subject" ADD COLUMN     "theoryMaxScore" INTEGER;

-- CreateTable
CREATE TABLE "TheoryScore" (
    "id" TEXT NOT NULL,
    "studentId" TEXT NOT NULL,
    "subjectId" TEXT NOT NULL,
    "score" DOUBLE PRECISION NOT NULL,
    "recordedBy" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TheoryScore_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TheoryScore_subjectId_idx" ON "TheoryScore"("subjectId");

-- CreateIndex
CREATE UNIQUE INDEX "TheoryScore_studentId_subjectId_key" ON "TheoryScore"("studentId", "subjectId");

-- AddForeignKey
ALTER TABLE "TheoryScore" ADD CONSTRAINT "TheoryScore_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TheoryScore" ADD CONSTRAINT "TheoryScore_subjectId_fkey" FOREIGN KEY ("subjectId") REFERENCES "Subject"("id") ON DELETE CASCADE ON UPDATE CASCADE;
