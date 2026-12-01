import React, { useCallback, useState } from 'react';
import { Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { BottomButton } from '../components/BottomButton';
import { HeightSlider } from '../components/HeightSlider';
import { IconContent } from '../components/IconContent';
import { MetricStepperCard } from '../components/MetricStepperCard';
import { ReuseableCard } from '../components/ReuseableCard';
import {
  COLORS,
  Gender,
  LAYOUT,
  LIMITS,
  TEXT_STYLES,
} from '../constants/constants';
import { CalculatorBrain } from '../models/CalculatorBrain';

const GENDER_OPTIONS: readonly {
  id: Gender;
  iconName: 'mars' | 'venus';
  label: string;
}[] = [
  { id: 'male', iconName: 'mars', label: 'MALE' },
  { id: 'female', iconName: 'venus', label: 'FEMALE' },
];

/**
 * Main Lab 8 input screen for selecting gender, height, weight, and age,
 * then calculating BMI and pushing ResultsPage onto the navigation stack.
 */
export function InputPage() {
  const { height: windowHeight } = useWindowDimensions();
  const isCompactHeight = windowHeight < 700;

  const [selectedGender, setSelectedGender] = useState<Gender>('male');
  const [height, setHeight] = useState<number>(LIMITS.defaultHeight);
  const [weight, setWeight] = useState<number>(LIMITS.defaultWeight);
  const [age, setAge] = useState<number>(LIMITS.defaultAge);

  const iconSize = isCompactHeight ? 54 : 74;
  const numberFontSize = isCompactHeight ? 42 : 48;
  const buttonSize = isCompactHeight ? 48 : 54;
  const cardGap = isCompactHeight ? 10 : LAYOUT.cardGap;

  const handleSelectGender = useCallback((gender: Gender) => {
    setSelectedGender(gender);
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync().catch(() => {});
    }
  }, []);

  const stepWeight = useCallback((delta: number) => {
    setWeight((prev) =>
      Math.min(LIMITS.maxWeight, Math.max(LIMITS.minWeight, prev + delta))
    );
  }, []);

  const stepAge = useCallback((delta: number) => {
    setAge((prev) =>
      Math.min(LIMITS.maxAge, Math.max(LIMITS.minAge, prev + delta))
    );
  }, []);

  const handleCalculate = useCallback(() => {
    const calc = new CalculatorBrain(height, weight);
    router.push({
      pathname: '/results',
      params: {
        bmiResult: calc.calculateBMI(),
        resultText: calc.getResult(),
        interpretation: calc.getInterpretation(),
      },
    });
  }, [height, weight]);

  const stepperCards = [
    {
      key: 'weight',
      label: 'WEIGHT',
      value: weight,
      min: LIMITS.minWeight,
      max: LIMITS.maxWeight,
      onDecrement: () => stepWeight(-1),
      onIncrement: () => stepWeight(1),
    },
    {
      key: 'age',
      label: 'AGE',
      value: age,
      min: LIMITS.minAge,
      max: LIMITS.maxAge,
      onDecrement: () => stepAge(-1),
      onIncrement: () => stepAge(1),
    },
  ];

  return (
    <View style={styles.screen}>
      <View style={[styles.cardsContainer, { gap: cardGap }]}>
        <View style={[styles.row, { gap: cardGap }]}>
          {GENDER_OPTIONS.map((option) => {
            const isActive = selectedGender === option.id;
            return (
              <ReuseableCard
                key={option.id}
                color={isActive ? COLORS.activeCard : COLORS.inactiveCard}
                isActive={isActive}
                onPress={() => handleSelectGender(option.id)}
                accessibilityLabel={`Select ${option.label.toLowerCase()} gender`}
                accessibilitySelected={isActive}
              >
                <IconContent
                  iconName={option.iconName}
                  label={option.label}
                  iconSize={iconSize}
                  isActive={isActive}
                />
              </ReuseableCard>
            );
          })}
        </View>

        <View style={styles.row}>
          <ReuseableCard color={COLORS.activeCard} style={styles.heightCard}>
            <Text style={TEXT_STYLES.label}>HEIGHT</Text>
            <View style={styles.heightValueRow}>
              <Text style={[TEXT_STYLES.number, { fontSize: numberFontSize }]}>
                {height}
              </Text>
              <Text style={[TEXT_STYLES.unit, styles.unitOffset]}>cm</Text>
            </View>
            <HeightSlider
              value={height}
              min={LIMITS.minHeight}
              max={LIMITS.maxHeight}
              onValueChange={setHeight}
            />
          </ReuseableCard>
        </View>

        <View style={[styles.row, { gap: cardGap }]}>
          {stepperCards.map((card) => (
            <MetricStepperCard
              key={card.key}
              label={card.label}
              value={card.value}
              min={card.min}
              max={card.max}
              onDecrement={card.onDecrement}
              onIncrement={card.onIncrement}
              numberFontSize={numberFontSize}
              buttonSize={buttonSize}
            />
          ))}
        </View>
      </View>

      <BottomButton
        title="CALCULATE"
        onPress={handleCalculate}
        accessibilityLabel="Calculate BMI"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.scaffoldBackground,
  },
  cardsContainer: {
    flex: 1,
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: 10,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  heightCard: {
    paddingHorizontal: 18,
  },
  heightValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginTop: 4,
    marginBottom: 4,
  },
  unitOffset: {
    marginLeft: 4,
  },
});
