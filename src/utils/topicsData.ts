import { Topic } from '../types';

export const TOPICS: Topic[] = [
  {
    id: '1',
    name: 'Arithmetic',
    category: 'Basic',
    isPremium: false,
    examples: [
      '2 + 2',
      '15 * 8',
      '144 / 12',
      '23 - 7',
    ],
  },
  {
    id: '2',
    name: 'Fractions',
    category: 'Basic',
    isPremium: false,
    examples: [
      '1/2 + 1/3',
      '3/4 * 2/5',
      '5/6 - 1/3',
      '2/3 / 4/5',
    ],
  },
  {
    id: '3',
    name: 'Linear Equations',
    category: 'Algebra',
    isPremium: false,
    examples: [
      '2x + 5 = 13',
      '3x - 7 = 14',
      '5x + 3 = 2x + 12',
      'x/4 + 3 = 7',
    ],
  },
  {
    id: '4',
    name: 'Quadratic Equations',
    category: 'Algebra',
    isPremium: false,
    examples: [
      'x^2 + 5x + 6 = 0',
      'x^2 - 4 = 0',
      '2x^2 + 3x - 2 = 0',
      'x^2 - 7x + 12 = 0',
    ],
  },
  {
    id: '5',
    name: 'Systems of Equations',
    category: 'Algebra',
    isPremium: true,
    examples: [
      'x + y = 5, x - y = 1',
      '2x + 3y = 12, x - y = 1',
      '3x + 2y = 16, 2x - y = 4',
    ],
  },
  {
    id: '6',
    name: 'Polynomials',
    category: 'Algebra',
    isPremium: true,
    examples: [
      'x^3 + 2x^2 - 5x + 3',
      '(x + 2)(x - 3)',
      'x^4 - 16',
    ],
  },
  {
    id: '7',
    name: 'Trigonometry',
    category: 'Trigonometry',
    isPremium: false,
    examples: [
      'sin(30)',
      'cos(45)',
      'tan(60)',
      'sin(x) + cos(x)',
    ],
  },
  {
    id: '8',
    name: 'Trigonometric Equations',
    category: 'Trigonometry',
    isPremium: true,
    examples: [
      'sin(x) = 0.5',
      'cos(x) = 1',
      'tan(x) = 1',
    ],
  },
  {
    id: '9',
    name: 'Derivatives',
    category: 'Calculus',
    isPremium: true,
    examples: [
      'd/dx x^2',
      'd/dx sin(x)',
      'd/dx e^x',
      'd/dx ln(x)',
    ],
  },
  {
    id: '10',
    name: 'Integrals',
    category: 'Calculus',
    isPremium: true,
    examples: [
      '∫ x^2 dx',
      '∫ sin(x) dx',
      '∫ e^x dx',
      '∫ 1/x dx',
    ],
  },
  {
    id: '11',
    name: 'Matrices',
    category: 'Linear Algebra',
    isPremium: true,
    examples: [
      '[[1,2],[3,4]] + [[5,6],[7,8]]',
      'det([[1,2],[3,4]])',
    ],
  },
  {
    id: '12',
    name: 'Statistics',
    category: 'Statistics',
    isPremium: true,
    examples: [
      'mean([1,2,3,4,5])',
      'median([1,2,3,4,5])',
      'std([1,2,3,4,5])',
    ],
  },
];

export const CATEGORIES = [
  'All',
  'Basic',
  'Algebra',
  'Trigonometry',
  'Calculus',
  'Linear Algebra',
  'Statistics',
];
