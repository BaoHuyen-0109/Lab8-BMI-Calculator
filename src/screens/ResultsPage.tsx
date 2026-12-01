import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { BottomButton } from '../components/BottomButton';
import { ReuseableCard } from '../components/ReuseableCard';
import { COLORS, LAYOUT, TEXT_STYLES } from '../constants/constants';

interface ResultsPageProps {
  bmiResult: string;
  resultText: string;
  interpretation: string;
  onRecalculate: () => void;
}

/**
 * Displays the calculated BMI score, health category, and advice,
 * with a RE-CALCULATE bottom bar to pop back to InputPage.
 */
export function ResultsPage({
  bmiResult,
  resultText,
  interpretation,
  onRecalculate,
}: ResultsPageProps) {
  const { height: windowHeight } = useWindowDimensions();
  const isCompactHeight = windowHeight < 700;

  return (
    <View style={styles.screen}>
      <View style={styles.titleContainer}>
        <Text
          style={[TEXT_STYLES.title, isCompactHeight && styles.compactTitle]}
        >
          Your Result
        </Text>
      </View>

      <View style={styles.cardWrapper}>
        <ReuseableCard color={COLORS.activeCard} style={styles.resultCard}>
          <Text style={TEXT_STYLES.resultText}>{resultText}</Text>
          <Text
            style={[
              TEXT_STYLES.bmiText,
              isCompactHeight && styles.compactBmiText,
            ]}
          >
            {bmiResult}
          </Text>
          <Text style={TEXT_STYLES.bodyText}>{interpretation}</Text>
        </ReuseableCard>
      </View>

      <BottomButton
        title="RE-CALCULATE"
        onPress={onRecalculate}
        accessibilityLabel="Re-calculate BMI"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.scaffoldBackground,
  },
  titleContainer: {
    paddingHorizontal: LAYOUT.screenPadding + 4,
    paddingTop: 14,
    paddingBottom: 14,
  },
  compactTitle: {
    fontSize: 34,
  },
  cardWrapper: {
    flex: 1,
    paddingHorizontal: LAYOUT.screenPadding,
  },
  resultCard: {
    justifyContent: 'space-evenly',
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  compactBmiText: {
    fontSize: 76,
  },
});
