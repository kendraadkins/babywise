import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Palette, Radius, Spacing } from '@/constants/theme';

type Props = {
  label: string;
  onPress: () => void;
  /** "solid" is pink with white text, "soft" is white with pink text. */
  variant?: 'solid' | 'soft';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** A rounded, friendly button used around the app. */
export function PillButton({ label, onPress, variant = 'solid', disabled, style }: Props) {
  const solid = variant === 'solid';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        solid ? styles.solid : styles.soft,
        (pressed || disabled) && styles.pressed,
        style,
      ]}>
      <ThemedText type="smallBold" style={{ color: solid ? Palette.white : Palette.roseDark }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: Spacing.two + 2,
    paddingHorizontal: Spacing.four,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solid: {
    backgroundColor: Palette.rose,
  },
  soft: {
    backgroundColor: Palette.white,
    borderWidth: 1.5,
    borderColor: Palette.pink,
  },
  pressed: {
    opacity: 0.6,
  },
});
