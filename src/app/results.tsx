import { router, useLocalSearchParams } from 'expo-router';
import { LIMITS } from '../constants/constants';
import { CalculatorBrain } from '../models/CalculatorBrain';
import { ResultsPage } from '../screens/ResultsPage';

type ResultsParams = {
  bmiResult?: string;
  resultText?: string;
  interpretation?: string;
};

export default function ResultsRoute() {
  const params = useLocalSearchParams<ResultsParams>();

  const hasValidParams =
    typeof params.bmiResult === 'string' &&
    params.bmiResult.length > 0 &&
    typeof params.resultText === 'string' &&
    params.resultText.length > 0 &&
    typeof params.interpretation === 'string' &&
    params.interpretation.length > 0;

  const fallbackBrain = new CalculatorBrain(
    LIMITS.defaultHeight,
    LIMITS.defaultWeight
  );

  const bmiResult = hasValidParams
    ? (params.bmiResult as string)
    : fallbackBrain.calculateBMI();
  const resultText = hasValidParams
    ? (params.resultText as string)
    : fallbackBrain.getResult();
  const interpretation = hasValidParams
    ? (params.interpretation as string)
    : fallbackBrain.getInterpretation();

  return (
    <ResultsPage
      bmiResult={bmiResult}
      resultText={resultText}
      interpretation={interpretation}
      onRecalculate={() => router.back()}
    />
  );
}
