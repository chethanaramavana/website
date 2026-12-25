export const RELATIONS_TEST_ID = 'g11-relations-free-30';
// 30-mark papers: Questions 1–6 are objective (1 mark each). Written answers reuse slots 17–24 and display as 7–14.
export const THIRTY_MARK_PAPER_IDS: ReadonlySet<string> = new Set([RELATIONS_TEST_ID, 'icse6-algebraic-expressions-02']);
// ICSE papers for grades other than 6 (ids icse5-…, icse7-… to icse12-…) all use the 30-mark format.
export const isThirtyMarkPaper = (id: string) => THIRTY_MARK_PAPER_IDS.has(id) || (!isIcseFullPaper(id) && /^icse(?:5|7|8|9|10|11|12)-/.test(id)) || /^g(?:7|8|9)-/.test(id);
// Full ICSE Class 10 sample papers (80 marks, 2½ hours): Question 1 has 15 objective parts (shown 1–15); written Questions 2–10 use slots 16–24.
export function isIcseFullPaper(id: string) { return /^icse(?:8|9|10)-sp-\d\d$/.test(id); }
// Full ISC Class 11 and 12 papers (2027 specimen pattern, 80 marks, 3 hours): Question 1 has 20 one-mark parts (18 MCQ + 2 assertion–reason, shown 1–20); written Questions 2–20 use slots 21–39.
export function isIscFullPaper(id: string) { return /^isc1[12]-sp-\d\d$/.test(id); }
const iscFullWrittenMarks: Record<number, number> = {21: 2, 22: 2, 23: 2, 24: 2, 25: 2, 26: 2, 27: 2, 28: 3, 29: 3, 30: 3, 31: 3, 32: 3, 33: 3, 34: 3, 35: 5, 36: 5, 37: 5, 38: 5, 39: 5};
const icseFullWrittenMarks: Record<number, number> = {16: 12, 17: 13, 18: 10, 19: 10, 20: 10, 21: 10, 22: 10, 23: 10, 24: 10};
export const writtenQuestionMarks: Record<number, number> = {17:2,18:2,19:2,20:3,21:3,22:3,23:5,24:4};
export const objectiveMaximum = (id: string) => isIscFullPaper(id) ? 20 : isIcseFullPaper(id) ? 15 : isFullPaper(id) ? 20 : isThirtyMarkPaper(id) ? 6 : 16;
export const paperMaximum = (id: string) => objectiveMaximum(id) + writtenMaximum(id);
export const answeringMinutes = (id: string) => isIscFullPaper(id) ? 180 : isIcseFullPaper(id) ? 150 : isFullPaper(id) ? 180 : isThirtyMarkPaper(id) ? 60 : 90;
export const displayQuestion = (id: string, number: number) => isIscFullPaper(id) && number >= 21 ? number - 19 : isIcseFullPaper(id) && number >= 16 ? number - 14 : isThirtyMarkPaper(id) && number >= 17 ? number - 10 : number;

// Full CBSE Class 10 and Class 12 sample papers (80 marks, 3 hours): Questions 1–20 objective, 21–38 written.
export const isFullPaper = (id: string) => /^cbse1[02]-sp-\d\d$/.test(id);
const fullPaperWrittenMarks: Record<number, number> = {
  21: 2, 22: 2, 23: 2, 24: 2, 25: 2, 26: 3, 27: 3, 28: 3, 29: 3, 30: 3, 31: 3,
  32: 5, 33: 5, 34: 5, 35: 5, 36: 4, 37: 4, 38: 4,
};
/** Marks for each written question of a paper. */
export const writtenMarksFor = (id: string): Record<number, number> => isIscFullPaper(id) ? iscFullWrittenMarks : isIcseFullPaper(id) ? icseFullWrittenMarks : isFullPaper(id) ? fullPaperWrittenMarks : writtenQuestionMarks;
export const writtenNumbers = (id: string) => Object.keys(writtenMarksFor(id)).map(Number).sort((a, b) => a - b);
// ICSE sample papers: Section B asks for any four of Questions 4–10, so the written maximum is 12 + 13 + 4 × 10 = 65.
export const writtenMaximum = (id: string) => isIcseFullPaper(id) ? 65 : Object.values(writtenMarksFor(id)).reduce((sum, marks) => sum + marks, 0);
export type WrittenSection = { title: string; subtitle: string; numbers: number[]; marks: number; caseStudy?: boolean; marksText?: string };
/** The written sections (B to E) of a paper, in order. */
export function writtenSections(id: string): WrittenSection[] {
  if (isIscFullPaper(id)) return [
    { title: 'Section B', subtitle: 'Questions 2–8 are Very Short Answer questions carrying 2 marks each.', numbers: [21, 22, 23, 24, 25, 26, 27], marks: 2 },
    { title: 'Section C', subtitle: 'Questions 9–15 are Short Answer questions carrying 3 marks each.', numbers: [28, 29, 30, 31, 32, 33, 34], marks: 3 },
    { title: 'Section D', subtitle: 'Questions 16–20 are Long Answer questions carrying 5 marks each.', numbers: [35, 36, 37, 38, 39], marks: 5 },
  ];
  if (isIcseFullPaper(id)) return [
    { title: 'Section A (continued)', subtitle: 'Questions 2 and 3 are compulsory. Question 2 carries 12 marks and Question 3 carries 13 marks.', numbers: [16, 17], marks: 12, marksText: '12 + 13 = 25' },
    { title: 'Section B', subtitle: 'Attempt any four questions from Questions 4–10. Each question carries 10 marks. If you answer more than four, only the best four are counted.', numbers: [18, 19, 20, 21, 22, 23, 24], marks: 10, marksText: '4 × 10 = 40' },
  ];
  if (isFullPaper(id)) return [
    { title: 'Section B', subtitle: 'Questions 21–25 are Very Short Answer questions carrying 2 marks each.', numbers: [21, 22, 23, 24, 25], marks: 2 },
    { title: 'Section C', subtitle: 'Questions 26–31 are Short Answer questions carrying 3 marks each.', numbers: [26, 27, 28, 29, 30, 31], marks: 3 },
    { title: 'Section D', subtitle: 'Questions 32–35 are Long Answer questions carrying 5 marks each.', numbers: [32, 33, 34, 35], marks: 5 },
    { title: 'Section E', subtitle: 'Questions 36–38 are case-study questions carrying 4 marks each.', numbers: [36, 37, 38], marks: 4, caseStudy: true },
  ];
  const n = (number: number) => displayQuestion(id, number);
  return [
    { title: 'Section B', subtitle: `Questions ${n(17)}–${n(19)} are Very Short Answer questions carrying 2 marks each.`, numbers: [17, 18, 19], marks: 2 },
    { title: 'Section C', subtitle: `Questions ${n(20)}–${n(22)} are Short Answer questions carrying 3 marks each.`, numbers: [20, 21, 22], marks: 3 },
    { title: 'Section D', subtitle: `Question ${n(23)} is a Long Answer question carrying 5 marks.`, numbers: [23], marks: 5 },
    { title: 'Section E', subtitle: `Question ${n(24)} is a case-study question carrying 4 marks.`, numbers: [24], marks: 4, caseStudy: true },
  ];
}
