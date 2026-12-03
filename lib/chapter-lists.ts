/** Chapter names in book order for every board and grade. Shared by the site's chapter pages and the 'All chapters' tables. */
import { cbseExtraChapters, icseUpperChapters } from './icse-upper-papers';

const grade10Chapters = [
  'Real Numbers',
  'Polynomials',
  'Pair of Linear Equations in Two Variables',
  'Quadratic Equations',
  'Arithmetic Progressions',
  'Triangles',
  'Coordinate Geometry',
  'Introduction to Trigonometry',
  'Some Applications of Trigonometry',
  'Circles',
  'Areas Related to Circles',
  'Surface Areas and Volumes',
  'Statistics',
  'Probability',
  'Sample Papers',
];

const grade6Chapters = [
  'Patterns in Mathematics',
  'Lines and Angles',
  'Number Play',
  'Data Handling and Presentation',
  'Prime Time',
  'Perimeter and Area',
  'Fractions',
  'Playing with Constructions',
  'Symmetry',
  'The Other Side of Zero',
];

const grade12Chapters = [
  'Relations and Functions',
  'Inverse Trigonometric Functions',
  'Matrices',
  'Determinants',
  'Continuity and Differentiability',
  'Applications of Derivatives',
  'Integrals',
  'Applications of Integrals',
  'Differential Equations',
  'Vector Algebra',
  'Three Dimensional Geometry',
  'Linear Programming',
  'Probability',
  'Sample Papers',
];

const grade11Chapters = [
  'Sets',
  'Relations and Functions',
  'Trigonometric Functions',
  'Complex Numbers and Quadratic Equations',
  'Linear Inequalities',
  'Permutations and Combinations',
  'Binomial Theorem',
  'Sequences and Series',
  'Straight Lines',
  'Conic Sections',
  'Introduction to Three-dimensional Geometry',
  'Limits and Derivatives',
  'Statistics',
  'Probability',
];

const icseGrade6Chapters = [
  'Knowing Our Numbers',
  'Whole Numbers',
  'Playing with Numbers',
  'Integers',
  'Sets',
  'Fractions',
  'Decimals',
  'Ratio and Proportion',
  'Percentage and Unitary Method',
  'Speed, Time and Distance',
  'Algebraic Expressions',
  'Simple Linear Equations',
  'Basic Geometrical Ideas',
  'Angles, Triangles and Quadrilaterals',
  'Three-Dimensional Shapes and Nets',
  'Symmetry and Practical Geometry',
  'Perimeter, Area and Unit Conversions',
  'Data Handling',
];

export const chaptersByBoard: Record<'CBSE' | 'ICSE' | 'IGCSE', Record<number, string[]>> = {
  CBSE: { 6: grade6Chapters, ...cbseExtraChapters, 10: grade10Chapters, 11: grade11Chapters, 12: grade12Chapters },
  ICSE: { 6: icseGrade6Chapters, ...icseUpperChapters },
  IGCSE: {},
};

