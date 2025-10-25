import { create, all } from 'mathjs';
import { Solution, SolutionStep, VisualizationData } from '../types';

const math = create(all);

class MathSolver {
  /**
   * Main solve function that determines problem type and solves accordingly
   */
  static solve(equation: string): Solution {
    const normalized = this.normalizeEquation(equation);

    // Detect problem type
    if (this.isQuadratic(normalized)) {
      return this.solveQuadratic(normalized);
    } else if (this.isLinear(normalized)) {
      return this.solveLinear(normalized);
    } else if (this.isTrigonometric(normalized)) {
      return this.solveTrigonometric(normalized);
    } else if (this.isDerivative(normalized)) {
      return this.solveDerivative(normalized);
    } else if (this.isIntegral(normalized)) {
      return this.solveIntegral(normalized);
    } else {
      return this.solveGeneral(normalized);
    }
  }

  /**
   * Normalize equation format
   */
  private static normalizeEquation(equation: string): string {
    return equation
      .replace(/\s+/g, '')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/\^/g, '^');
  }

  /**
   * Check if equation is quadratic
   */
  private static isQuadratic(equation: string): boolean {
    return /x\^2|x²/.test(equation) && !/(x\^3|x³|sin|cos|tan|log|ln)/.test(equation);
  }

  /**
   * Check if equation is linear
   */
  private static isLinear(equation: string): boolean {
    return /x/.test(equation) && !/x\^|x²|sin|cos|tan/.test(equation);
  }

  /**
   * Check if equation is trigonometric
   */
  private static isTrigonometric(equation: string): boolean {
    return /sin|cos|tan/.test(equation);
  }

  /**
   * Check if it's a derivative problem
   */
  private static isDerivative(equation: string): boolean {
    return /d\/dx|derivative|differentiate/.test(equation.toLowerCase());
  }

  /**
   * Check if it's an integral problem
   */
  private static isIntegral(equation: string): boolean {
    return /integral|integrate|∫/.test(equation.toLowerCase());
  }

  /**
   * Solve quadratic equation: ax² + bx + c = 0
   */
  private static solveQuadratic(equation: string): Solution {
    // Extract coefficients
    const parts = equation.replace(/\s+/g, '').split('=');
    const expr = parts[0];

    // Simple pattern matching for ax^2 + bx + c
    let a = 1, b = 0, c = 0;

    const x2Match = expr.match(/([+-]?\d*\.?\d*)x\^?2|x²/);
    const xMatch = expr.match(/([+-]?\d*\.?\d*)x(?!\^)/);
    const cMatch = expr.match(/([+-]?\d+\.?\d*)(?!x)/);

    if (x2Match) {
      a = x2Match[1] ? parseFloat(x2Match[1]) || 1 : 1;
    }
    if (xMatch) {
      b = xMatch[1] ? parseFloat(xMatch[1]) || 1 : 1;
    }
    if (cMatch) {
      c = parseFloat(cMatch[1]) || 0;
    }

    const discriminant = b * b - 4 * a * c;

    const steps: SolutionStep[] = [
      {
        id: '1',
        description: 'Identify coefficients',
        expression: `a = ${a}, b = ${b}, c = ${c}`,
        explanation: 'From the standard form ax² + bx + c = 0',
        expanded: false,
      },
      {
        id: '2',
        description: 'Calculate discriminant',
        expression: `Δ = b² - 4ac = ${b}² - 4(${a})(${c}) = ${discriminant}`,
        explanation: 'The discriminant determines the nature of roots',
        expanded: false,
      },
    ];

    let finalAnswer = '';

    if (discriminant > 0) {
      const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
      const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);

      steps.push({
        id: '3',
        description: 'Apply quadratic formula',
        expression: `x = (-b ± √Δ) / 2a`,
        explanation: 'Since Δ > 0, we have two real roots',
        expanded: false,
      });

      finalAnswer = `x₁ = ${x1.toFixed(2)}, x₂ = ${x2.toFixed(2)}`;

      steps.push({
        id: '4',
        description: 'Calculate roots',
        expression: finalAnswer,
        expanded: false,
      });
    } else if (discriminant === 0) {
      const x = -b / (2 * a);
      finalAnswer = `x = ${x.toFixed(2)} (double root)`;

      steps.push({
        id: '3',
        description: 'Calculate root',
        expression: finalAnswer,
        explanation: 'Since Δ = 0, we have one repeated root',
        expanded: false,
      });
    } else {
      finalAnswer = 'No real solutions (complex roots)';

      steps.push({
        id: '3',
        description: 'Result',
        expression: finalAnswer,
        explanation: 'Since Δ < 0, roots are complex',
        expanded: false,
      });
    }

    // Create visualization data
    const visualization: VisualizationData = {
      type: 'graph',
      equation: `${a}x^2 + ${b}x + ${c}`,
      data: { a, b, c, discriminant },
    };

    return {
      steps,
      finalAnswer,
      visualization,
    };
  }

  /**
   * Solve linear equation: ax + b = c
   */
  private static solveLinear(equation: string): Solution {
    const parts = equation.split('=');
    let leftSide = parts[0] || '';
    let rightSide = parts[1] || '0';

    const steps: SolutionStep[] = [
      {
        id: '1',
        description: 'Original equation',
        expression: equation,
        expanded: false,
      },
    ];

    try {
      // Move all terms to left side
      const expr = `${leftSide}-(${rightSide})`;

      steps.push({
        id: '2',
        description: 'Rearrange equation',
        expression: `${expr} = 0`,
        explanation: 'Move all terms to one side',
        expanded: false,
      });

      // Solve for x
      const solution = math.simplify(expr);
      const xValue = math.evaluate(expr.replace(/x/g, '0'));

      let finalAnswer = `x = ${(-xValue).toFixed(2)}`;

      steps.push({
        id: '3',
        description: 'Solve for x',
        expression: finalAnswer,
        expanded: false,
      });

      return { steps, finalAnswer };
    } catch (error) {
      return {
        steps: [{
          id: '1',
          description: 'Error',
          expression: 'Could not solve equation',
          expanded: false,
        }],
        finalAnswer: 'Error solving equation',
      };
    }
  }

  /**
   * Solve trigonometric expressions
   */
  private static solveTrigonometric(equation: string): Solution {
    const steps: SolutionStep[] = [
      {
        id: '1',
        description: 'Original expression',
        expression: equation,
        expanded: false,
      },
    ];

    try {
      const result = math.evaluate(equation.replace(/x/g, '0'));

      steps.push({
        id: '2',
        description: 'Evaluate',
        expression: `Result = ${result.toFixed(4)}`,
        explanation: 'Evaluated at x = 0',
        expanded: false,
      });

      return {
        steps,
        finalAnswer: result.toFixed(4),
      };
    } catch (error) {
      return {
        steps,
        finalAnswer: 'Error evaluating trigonometric expression',
      };
    }
  }

  /**
   * Solve derivative (simplified symbolic differentiation)
   */
  private static solveDerivative(equation: string): Solution {
    const steps: SolutionStep[] = [
      {
        id: '1',
        description: 'Find derivative',
        expression: equation,
        expanded: false,
      },
    ];

    try {
      const expr = equation.replace(/d\/dx|derivative of|differentiate/gi, '').trim();

      const derivative = math.derivative(expr, 'x').toString();

      steps.push({
        id: '2',
        description: 'Apply derivative rules',
        expression: `d/dx(${expr}) = ${derivative}`,
        explanation: 'Using power rule, chain rule, etc.',
        expanded: false,
      });

      return {
        steps,
        finalAnswer: derivative,
      };
    } catch (error) {
      return {
        steps,
        finalAnswer: 'Error computing derivative',
      };
    }
  }

  /**
   * Solve integral (simplified)
   */
  private static solveIntegral(equation: string): Solution {
    const steps: SolutionStep[] = [
      {
        id: '1',
        description: 'Find integral',
        expression: equation,
        expanded: false,
      },
    ];

    // Simplified integral solving
    return {
      steps,
      finalAnswer: 'Integral computation (simplified in demo)',
    };
  }

  /**
   * General solver for other expressions
   */
  private static solveGeneral(equation: string): Solution {
    const steps: SolutionStep[] = [
      {
        id: '1',
        description: 'Evaluate expression',
        expression: equation,
        expanded: false,
      },
    ];

    try {
      const result = math.evaluate(equation);

      steps.push({
        id: '2',
        description: 'Result',
        expression: `= ${result}`,
        expanded: false,
      });

      return {
        steps,
        finalAnswer: result.toString(),
      };
    } catch (error) {
      return {
        steps: [{
          id: '1',
          description: 'Error',
          expression: 'Could not evaluate expression',
          expanded: false,
        }],
        finalAnswer: 'Error',
      };
    }
  }
}

export default MathSolver;
