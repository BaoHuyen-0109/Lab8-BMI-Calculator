import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { COLORS, TEXT_STYLES } from '../constants/constants';

export type GenderIconName = 'mars' | 'venus';

interface IconContentProps {
  iconName: GenderIconName;
  label: string;
  iconSize?: number;
  isActive?: boolean;
}

/**
 * Displays a centered gender icon and uppercase label inside a ReuseableCard.
 */
export function IconContent({
  iconName,
  label,
  iconSize = 72,
  isActive = false,
}: IconContentProps) {
  return (
    <View style={styles.container}>
      <FontAwesome5
        name={iconName}
        size={iconSize}
        color={COLORS.textPrimary}
      />
      <Text
        style={[
          TEXT_STYLES.label,
          styles.labelSpacing,
          isActive && styles.activeLabel,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelSpacing: {
    marginTop: 14,
  },
  activeLabel: {
    color: COLORS.textPrimary,
  },
});
