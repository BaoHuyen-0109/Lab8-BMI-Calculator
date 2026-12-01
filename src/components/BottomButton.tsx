import React from 'react';
import { Platform, Pressable, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { COLORS, LAYOUT, TEXT_STYLES } from '../constants/constants';

interface BottomButtonProps {
  title: string;
  onPress: () => void;
  accessibilityLabel?: string;
}

/**
 * Full-width primary bottom action bar matching Flutter Lab 8's BottomButton.
 * Extends cleanly into the iPhone home-indicator safe area while centering its label.
 */
export function BottomButton({
  title,
  onPress,
  accessibilityLabel,
}: BottomButtonProps) {
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 8);

  const handlePress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      style={({ pressed }) => [
        styles.container,
        {
          height: LAYOUT.bottomContainerHeight + bottomInset,
          paddingBottom: bottomInset,
          backgroundColor: pressed
            ? COLORS.bottomContainerPressed
            : COLORS.bottomContainer,
        },
      ]}
    >
      <Text style={TEXT_STYLES.largeButton}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
  },
});
