import type { BmiResultCategory } from '../constants/constants';

/**
 * Computes BMI from height (cm) and weight (kg) and maps the value
 * to its health classification and recommendation message.
 */
export class CalculatorBrain {
  readonly height: number;
  readonly weight: number;
  private readonly bmi: number;

  constructor(height: number, weight: number) {
    this.height = height;
    this.weight = weight;
    const heightInMeters = height / 100;
    this.bmi =
      heightInMeters > 0 ? weight / (heightInMeters * heightInMeters) : 0;
  }

  /**
   * Returns the BMI rounded to one decimal place (e.g. "16.6").
   */
  calculateBMI(): string {
    return this.bmi.toFixed(1);
  }

  /**
   * Returns the raw numeric BMI value.
   */
  getBMIValue(): number {
    return this.bmi;
  }

  /**
   * Returns the BMI health category based on standard WHO thresholds.
   */
  getResult(): BmiResultCategory {
    if (this.bmi >= 25) {
      return 'OVERWEIGHT';
    }
    if (this.bmi >= 18.5) {
      return 'NORMAL';
    }
    return 'UNDERWEIGHT';
  }

  /**
   * Returns an actionable health interpretation matching the BMI category.
   */
  getInterpretation(): string {
    if (this.bmi >= 25) {
      return 'You have a higher than normal body weight. Try to exercise more.';
    }
    if (this.bmi >= 18.5) {
      return 'You have a normal body weight. Good job!';
    }
    return 'You have a lower than normal body weight. You can eat a bit more.';
  }
}
