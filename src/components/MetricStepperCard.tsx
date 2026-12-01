import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TEXT_STYLES } from '../constants/constants';
import { ReuseableCard } from './ReuseableCard';
import { RoundIconButton } from './RoundIconButton';

interface MetricStepperCardProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onDecrement: () => void;
  onIncrement: () => void;
  numberFontSize: number;
  buttonSize: number;
}

/**
 * Reusable card with a metric label, large numeric value, and -/+ round stepper buttons.
 * Used for both Weight and Age cards on InputPage.
 */
export function MetricStepperCard({
  label,
  value,
  min,
  max,
  onDecrement,
  onIncrement,
  numberFontSize,
  buttonSize,
}: MetricStepperCardProps) {
  return (
    <ReuseableCard>
      <Text style={TEXT_STYLES.label}>{label}</Text>
      <Text style={[TEXT_STYLES.number, { fontSize: numberFontSize }]}>
        {value}
      </Text>
      <View style={styles.buttonRow}>
        <RoundIconButton
          iconName="minus"
          onPress={onDecrement}
          disabled={value <= min}
          accessibilityLabel={`Decrease ${label.toLowerCase()}`}
          size={buttonSize}
        />
        <RoundIconButton
          iconName="plus"
          onPress={onIncrement}
          disabled={value >= max}
          accessibilityLabel={`Increase ${label.toLowerCase()}`}
          size={buttonSize}
        />
      </View>
    </ReuseableCard>
  );
}

const styles = StyleSheet.create({
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 8,
  },
});
