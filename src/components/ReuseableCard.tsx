import React from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { COLORS, LAYOUT } from '../constants/constants';

interface ReuseableCardProps {
  color?: string;
  onPress?: () => void;
  isActive?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilitySelected?: boolean;
  children: React.ReactNode;
}

/**
 * Reusable dark card container equivalent to Flutter's ReuseableCard widget.
 * Renders an interactive Pressable when onPress is provided, or a static View otherwise.
 */
export function ReuseableCard({
  color = COLORS.activeCard,
  onPress,
  isActive = false,
  style,
  accessibilityLabel,
  accessibilitySelected,
  children,
}: ReuseableCardProps) {
  const cardStyles = [
    styles.card,
    {
      backgroundColor: color,
      borderColor: isActive ? COLORS.activeCardBorder : 'transparent',
    },
    style,
  ];

  if (!onPress) {
    return <View style={cardStyles}>{children}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={
        accessibilitySelected !== undefined
          ? { selected: accessibilitySelected }
          : undefined
      }
      style={({ pressed }) => [
        ...cardStyles,
        pressed && styles.pressed,
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: LAYOUT.cardBorderRadius,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.985 }],
  },
});
