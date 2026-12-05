import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { CardShadow, Palette, PriorityColors, Radius, Spacing } from '@/constants/theme';
import { formatPrice, type BabyItem } from '@/data/items';
import { useChecklist } from '@/state/checklist-context';

export function ItemCard({ item }: { item: BabyItem }) {
  const { have, toggle } = useChecklist();
  const [open, setOpen] = useState(false);
  const owned = have.has(item.id);
  const colors = PriorityColors[item.priority];

  return (
    <View style={[styles.card, owned && styles.cardOwned]}>
      <Pressable onPress={() => setOpen((o) => !o)} accessibilityRole="button" style={styles.top}>
        <View style={styles.row}>
          <ThemedText type="heading" style={[styles.name, owned && styles.ownedText]}>
            {item.name}
          </ThemedText>
          <View style={[styles.priceChip, { backgroundColor: colors.background }]}>
            <ThemedText type="smallBold" style={{ color: colors.text }}>
              ~{formatPrice(item.typicalPrice)}
            </ThemedText>
          </View>
        </View>
        <ThemedText type="small" themeColor="textSecondary">
          {item.why}
        </ThemedText>
        <ThemedText type="small" style={styles.more}>
          {open ? 'Hide cheaper options ▲' : 'See cheaper options ▼'}
        </ThemedText>
      </Pressable>

      {open && (
        <View style={styles.details}>
          {item.buyNewOnly && (
            <ThemedText type="small" style={styles.safety}>
              🛡️ Safety item: buy new, and check it meets current safety standards.
            </ThemedText>
          )}
          {item.dupes.length === 0 ? (
            <ThemedText type="small" themeColor="textSecondary">
              No cheaper option needed. Most families skip this.
            </ThemedText>
          ) : (
            item.dupes.map((dupe) => (
              <View key={dupe.name} style={styles.dupe}>
                <View style={styles.row}>
                  <ThemedText type="smallBold" style={styles.name}>
                    {dupe.name}
                  </ThemedText>
                  <ThemedText type="smallBold" style={{ color: Palette.mintDark }}>
                    ~{formatPrice(dupe.price)}
                  </ThemedText>
                </View>
                {dupe.note && (
                  <ThemedText type="small" themeColor="textSecondary">
                    {dupe.note}
                  </ThemedText>
                )}
              </View>
            ))
          )}
        </View>
      )}

      <Pressable
        onPress={() => toggle(item.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: owned }}
        style={({ pressed }) => [styles.toggle, owned && styles.toggleOn, pressed && styles.pressed]}>
        <ThemedText type="smallBold" style={{ color: owned ? Palette.white : Palette.roseDark }}>
          {owned ? '✓ Got it!' : '♡ Mark as got it'}
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Radius.card,
    gap: Spacing.three,
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.line,
    ...CardShadow,
  },
  cardOwned: {
    backgroundColor: '#FFFBFC',
  },
  top: {
    gap: Spacing.one,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  name: {
    flexShrink: 1,
  },
  ownedText: {
    color: Palette.mauve,
  },
  priceChip: {
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two + 2,
    borderRadius: Radius.pill,
  },
  more: {
    color: Palette.rose,
    marginTop: Spacing.one,
  },
  details: {
    gap: Spacing.two,
    backgroundColor: Palette.blush,
    borderRadius: Radius.small,
    padding: Spacing.three,
  },
  dupe: {
    gap: Spacing.half,
  },
  safety: {
    color: Palette.butterDark,
    backgroundColor: Palette.butter,
    padding: Spacing.two,
    borderRadius: Radius.small,
    overflow: 'hidden',
  },
  toggle: {
    alignSelf: 'flex-start',
    paddingVertical: Spacing.one + 2,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
    borderColor: Palette.pink,
  },
  toggleOn: {
    backgroundColor: Palette.rose,
    borderColor: Palette.rose,
  },
  pressed: {
    opacity: 0.6,
  },
});
