/** Owner-approved public copies of existing notes. This list grants no product access. */
export const publicNotes = [
  { grade: 6, chapter: 2, slug: 'lines-and-angles', notesSlug: 'g6-lines-angles', title: 'Lines and Angles' },
  { grade: 6, chapter: 7, slug: 'fractions', notesSlug: 'g6-fractions', title: 'Fractions' },
  { grade: 7, chapter: 1, slug: 'large-numbers-around-us', notesSlug: 'g7-large-numbers', title: 'Large Numbers Around Us' },
  { grade: 7, chapter: 8, slug: 'working-with-fractions', notesSlug: 'g7-working-with-fractions', title: 'Working with Fractions' },
  { grade: 8, chapter: 5, slug: 'number-play', notesSlug: 'g8-number-play', title: 'Number Play' },
  { grade: 8, chapter: 4, slug: 'quadrilaterals', notesSlug: 'g8-quadrilaterals', title: 'Quadrilaterals' },
  { grade: 9, chapter: 2, slug: 'introduction-to-polynomials', notesSlug: 'g9-polynomials', title: 'Introduction to Polynomials' },
  { grade: 9, chapter: 6, slug: 'coordinate-geometry', notesSlug: 'g9-coordinate-geometry', title: 'Coordinate Geometry' },
  { grade: 10, chapter: 2, slug: 'polynomials', notesSlug: 'polynomials', title: 'Polynomials' },
  { grade: 10, chapter: 9, slug: 'applications-of-trigonometry', notesSlug: 'applications-trigonometry', title: 'Some Applications of Trigonometry' },
  { grade: 11, chapter: 2, slug: 'relations-and-functions', notesSlug: 'g11-relations-functions', title: 'Relations and Functions' },
  { grade: 11, chapter: 3, slug: 'trigonometric-functions', notesSlug: 'g11-trigonometric-functions', title: 'Trigonometric Functions' },
  { grade: 12, chapter: 5, slug: 'continuity-and-differentiability', notesSlug: 'g12-continuity-differentiability', title: 'Continuity and Differentiability' },
  { grade: 12, chapter: 7, slug: 'integrals', notesSlug: 'g12-integrals', title: 'Integrals' },
] as const;

export type PublicNote = (typeof publicNotes)[number];
export const publicNotePath = (note: PublicNote) => `/free-notes/cbse/grade-${note.grade}/${note.slug}`;
export const findPublicNote = (board: string, grade: string, slug: string) => board === 'cbse'
  ? publicNotes.find(note => grade === `grade-${note.grade}` && slug === note.slug)
  : undefined;
