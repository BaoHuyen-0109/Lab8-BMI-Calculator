import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AccessibilityActionEvent,
  GestureResponderEvent,
  LayoutChangeEvent,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { COLORS } from '../constants/constants';

interface HeightSliderProps {
  value: number;
  min: number;
  max: number;
  onValueChange: (nextValue: number) => void;
}

const THUMB_RADIUS = 15;
const OVERLAY_RADIUS = 28;
const TRACK_HEIGHT = 3;

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

/**
 * Custom cross-platform height slider matching Flutter Lab 8's SliderTheme:
 * white active track, muted inactive track, #EB1555 circular thumb, and translucent pink halo.
 */
export function HeightSlider({
  value,
  min,
  max,
  onValueChange,
}: HeightSliderProps) {
  const [outerWidth, setOuterWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const outerWidthRef = useRef(0);
  const startLocationXRef = useRef(0);
  const startPageXRef = useRef(0);
  const lastEmittedRef = useRef(value);
  const onValueChangeRef = useRef(onValueChange);

  useEffect(() => {
    onValueChangeRef.current = onValueChange;
  }, [onValueChange]);

  useEffect(() => {
    lastEmittedRef.current = value;
  }, [value]);

  const emitValueFromX = useCallback(
    (rawX: number) => {
      const usableWidth = outerWidthRef.current - THUMB_RADIUS * 2;
      if (usableWidth <= 0) {
        return;
      }
      const clampedX = clamp(rawX - THUMB_RADIUS, 0, usableWidth);
      const ratio = clampedX / usableWidth;
      const nextValue = Math.round(min + ratio * (max - min));

      if (nextValue !== lastEmittedRef.current) {
        lastEmittedRef.current = nextValue;
        onValueChangeRef.current(nextValue);
        if (Platform.OS !== 'web') {
          Haptics.selectionAsync().catch(() => {});
        }
      }
    },
    [min, max]
  );

  const handleResponderGrant = useCallback(
    (evt: GestureResponderEvent) => {
      setIsDragging(true);
      startLocationXRef.current = evt.nativeEvent.locationX;
      startPageXRef.current = evt.nativeEvent.pageX;
      emitValueFromX(startLocationXRef.current);
    },
    [emitValueFromX]
  );

  const handleResponderMove = useCallback(
    (evt: GestureResponderEvent) => {
      const dx = evt.nativeEvent.pageX - startPageXRef.current;
      emitValueFromX(startLocationXRef.current + dx);
    },
    [emitValueFromX]
  );

  const handleResponderEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleLayout = (event: LayoutChangeEvent) => {
    const nextWidth = event.nativeEvent.layout.width;
    outerWidthRef.current = nextWidth;
    setOuterWidth(nextWidth);
  };

  const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
    if (event.nativeEvent.actionName === 'increment') {
      onValueChange(clamp(value + 1, min, max));
    } else if (event.nativeEvent.actionName === 'decrement') {
      onValueChange(clamp(value - 1, min, max));
    }
  };

  const progress = max > min ? clamp((value - min) / (max - min), 0, 1) : 0;
  const usableWidth = Math.max(0, outerWidth - THUMB_RADIUS * 2);
  const thumbCenterX = progress * usableWidth;

  return (
    <View
      onLayout={handleLayout}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={handleResponderGrant}
      onResponderMove={handleResponderMove}
      onResponderRelease={handleResponderEnd}
      onResponderTerminate={handleResponderEnd}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel="Height in centimeters"
      accessibilityValue={{ min, max, now: value, text: `${value} cm` }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={handleAccessibilityAction}
      style={styles.touchArea}
    >
      <View pointerEvents="none" style={styles.trackWrapper}>
        <View style={styles.inactiveTrack} />
        <View style={[styles.activeTrack, { width: thumbCenterX }]} />
        <View
          style={[
            styles.thumbOverlay,
            {
              left: thumbCenterX - OVERLAY_RADIUS,
              opacity: outerWidth > 0 ? (isDragging ? 1 : 0.65) : 0,
              transform: [{ scale: isDragging ? 1 : 0.72 }],
            },
          ]}
        >
          <View style={styles.thumb} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  touchArea: {
    width: '100%',
    height: OVERLAY_RADIUS * 2,
    paddingHorizontal: THUMB_RADIUS,
    justifyContent: 'center',
  },
  trackWrapper: {
    width: '100%',
    height: OVERLAY_RADIUS * 2,
    justifyContent: 'center',
  },
  inactiveTrack: {
    width: '100%',
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: COLORS.sliderInactiveTrack,
  },
  activeTrack: {
    position: 'absolute',
    left: 0,
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: COLORS.sliderActiveTrack,
  },
  thumbOverlay: {
    position: 'absolute',
    width: OVERLAY_RADIUS * 2,
    height: OVERLAY_RADIUS * 2,
    borderRadius: OVERLAY_RADIUS,
    backgroundColor: COLORS.sliderOverlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumb: {
    width: THUMB_RADIUS * 2,
    height: THUMB_RADIUS * 2,
    borderRadius: THUMB_RADIUS,
    backgroundColor: COLORS.sliderThumb,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 4,
    elevation: 4,
  },
});
