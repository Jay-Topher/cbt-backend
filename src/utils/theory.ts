export function roundScore(n: number): number {
  return Math.round(n * 100) / 100;
}

// Returns an error message, or null when the score is valid.
export function validateTheoryScore(score: unknown, max: number | null): string | null {
  if (max === null) return "Theory max score is not set for this subject";
  if (typeof score !== "number" || !Number.isFinite(score)) return "`score` must be a number";
  if (score < 0 || score > max) return `\`score\` must be between 0 and ${max}`;
  return null;
}

export function sumScores(rows: { score: number | null }[]): number {
  return roundScore(rows.reduce((acc, r) => acc + (r.score ?? 0), 0));
}
