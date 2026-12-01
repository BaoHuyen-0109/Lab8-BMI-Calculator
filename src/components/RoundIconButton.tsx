import React, { useCallback, useEffect, useRef } from 'react';
import { Platform, Pressable, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { COLORS } from '../constants/constants';

export type RoundButtonIconName = 'minus' | 'plus';

interface RoundIconButtonProps {
  iconName: RoundButtonIconName;
  onPress: () => void;
  accessibilityLabel: string;
  disabled?: boolean;
  size?: number;
}

const INITIAL_REPEAT_DELAY_MS = 350;
const REPEAT_INTERVAL_MS = 85;

/**
 * Circular +/- button with tap and press-and-hold auto-repeat support.
 */
export function RoundIconButton({
  iconName,
  onPress,
  accessibilityLabel,
  disabled = false,
  size = 54,
}: RoundIconButtonProps) {
  const onPressRef = useRef(onPress);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const didRepeatRef = useRef(false);

  useEffect(() => {
    onPressRef.current = onPress;
  }, [onPress]);

  const stopRepeating = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (disabled) {
      stopRepeating();
    }
    return stopRepeating;
  }, [disabled, stopRepeating]);

  const triggerStep = useCallback((withHaptic: boolean) => {
    onPressRef.current();
    if (withHaptic && Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
  }, []);

  const handlePressIn = useCallback(() => {
    if (disabled) {
      return;
    }
    didRepeatRef.current = false;
    stopRepeating();

    timeoutRef.current = setTimeout(() => {
      didRepeatRef.current = true;
      triggerStep(false);
      intervalRef.current = setInterval(() => {
        triggerStep(false);
      }, REPEAT_INTERVAL_MS);
    }, INITIAL_REPEAT_DELAY_MS);
  }, [disabled, stopRepeating, triggerStep]);

  const handlePress = useCallback(() => {
    if (disabled || didRepeatRef.current) {
      didRepeatRef.current = false;
      return;
    }
    triggerStep(true);
  }, [disabled, triggerStep]);

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={stopRepeating}
      onPress={handlePress}
      disabled={disabled}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: pressed
            ? COLORS.roundButtonPressed
            : COLORS.roundButton,
        },
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <FontAwesome5
        name={iconName}
        size={Math.round(size * 0.34)}
        color={COLORS.textPrimary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  pressed: {
    transform: [{ scale: 0.94 }],
  },
  disabled: {
    opacity: 0.4,
  },
});
