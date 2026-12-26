import { Category } from "@prisma/client";

export const SCIENCE_SUBJECT_CODES = ["ENG", "MTH", "CHE", "BIO", "PHY"];
export const ARTS_SUBJECT_CODES = ["ENG", "MTH", "CIV", "ECO", "GOV"];

export function subjectCodesFor(category: Category): string[] {
  return category === Category.SCIENCE ? SCIENCE_SUBJECT_CODES : ARTS_SUBJECT_CODES;
}
