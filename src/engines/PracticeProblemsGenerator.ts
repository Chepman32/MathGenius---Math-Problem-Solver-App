import { PracticeProblem, MathProblem, Solution } from '../types';
import MathSolver from './MathSolver';

class PracticeProblemsGenerator {
  /**
   * Generate a similar problem based on an existing one
   */
  static generateSimilar(originalProblem: MathProblem): PracticeProblem {
    const problemType = this.detectProblemType(originalProblem.input);

    switch (problemType) {
      case 'quadratic':
        return this.generateQuadratic();
      case 'linear':
        return this.generateLinear();
      case 'trigonometric':
        return this.generateTrigonometric();
      default:
        return this.generateLinear();
    }
  }

  /**
   * Generate practice problems by topic
   */
  static generateByTopic(topic: string, difficulty: 'easy' | 'medium' | 'hard'): PracticeProblem[] {
    const problems: PracticeProblem[] = [];

    switch (topic) {
      case 'algebra':
        problems.push(this.generateLinear(difficulty));
        problems.push(this.generateQuadratic(difficulty));
        break;
      case 'trigonometry':
        problems.push(this.generateTrigonometric(difficulty));
        break;
      case 'calculus':
        problems.push(this.generateDerivative(difficulty));
        break;
      default:
        problems.push(this.generateLinear(difficulty));
    }

    return problems;
  }

  private static detectProblemType(equation: string): string {
    if (/x\^2|x²/.test(equation)) return 'quadratic';
    if (/sin|cos|tan/.test(equation)) return 'trigonometric';
    if (/x/.test(equation)) return 'linear';
    return 'arithmetic';
  }

  private static generateQuadratic(difficulty: 'easy' | 'medium' | 'hard' = 'medium'): PracticeProblem {
    const a = this.randomInt(1, difficulty === 'easy' ? 3 : 5);
    const b = this.randomInt(-10, 10);
    const c = this.randomInt(-10, 10);

    const problem = `${a}x^2 + ${b}x + ${c} = 0`;
    const solution = MathSolver.solve(problem);

    return {
      id: Date.now().toString(),
      topic: 'Quadratic Equations',
      difficulty,
      problem,
      solution,
    };
  }

  private static generateLinear(difficulty: 'easy' | 'medium' | 'hard' = 'medium'): PracticeProblem {
    const a = this.randomInt(1, difficulty === 'easy' ? 5 : 10);
    const b = this.randomInt(-20, 20);
    const c = this.randomInt(-20, 20);

    const problem = `${a}x + ${b} = ${c}`;
    const solution = MathSolver.solve(problem);

    return {
      id: Date.now().toString(),
      topic: 'Linear Equations',
      difficulty,
      problem,
      solution,
    };
  }

  private static generateTrigonometric(difficulty: 'easy' | 'medium' | 'hard' = 'medium'): PracticeProblem {
    const functions = ['sin', 'cos', 'tan'];
    const func = functions[Math.floor(Math.random() * functions.length)];
    const coefficient = this.randomInt(1, 5);

    const problem = `${func}(${coefficient}x)`;
    const solution = MathSolver.solve(problem);

    return {
      id: Date.now().toString(),
      topic: 'Trigonometry',
      difficulty,
      problem,
      solution,
    };
  }

  private static generateDerivative(difficulty: 'easy' | 'medium' | 'hard' = 'medium'): PracticeProblem {
    const power = difficulty === 'easy' ? 2 : this.randomInt(2, 5);
    const coefficient = this.randomInt(1, 10);

    const problem = `d/dx ${coefficient}x^${power}`;
    const solution = MathSolver.solve(problem);

    return {
      id: Date.now().toString(),
      topic: 'Derivatives',
      difficulty,
      problem,
      solution,
    };
  }

  private static randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}

export default PracticeProblemsGenerator;
