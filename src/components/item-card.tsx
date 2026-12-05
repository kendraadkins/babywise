import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { formatPrice, type BabyItem } from '@/data/items';
import { useChecklist } from '@/state/checklist-context';

export function ItemCard({ item }: { item: BabyItem }) {
  const { have, toggle } = useChecklist();
  const [open, setOpen] = useState(false);
  const owned = have.has(item.id);

  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <Pressable onPress={() => setOpen((o) => !o)} accessibilityRole="button">
        <View style={styles.row}>
          <ThemedText type="smallBold" style={styles.name}>
            {item.name}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            ~{formatPrice(item.typicalPrice)}
          </ThemedText>
        </View>
        <ThemedText type="small" themeColor="textSecondary">
          {item.why}
        </ThemedText>
      </Pressable>

      {open && (
        <View style={styles.details}>
          {item.buyNewOnly && (
            <ThemedText type="small" style={styles.safety}>
              Safety item: buy new, and check it meets current safety standards.
            </ThemedText>
          )}
          {item.dupes.length === 0 ? (
            <ThemedText type="small">No cheaper option needed. Most families skip this.</ThemedText>
          ) : (
            item.dupes.map((dupe) => (
              <View key={dupe.name} style={styles.dupe}>
                <View style={styles.row}>
                  <ThemedText type="small" style={styles.name}>
                    Cheaper: {dupe.name}
                  </ThemedText>
                  <ThemedText type="smallBold">~{formatPrice(dupe.price)}</ThemedText>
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
        style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type={owned ? 'backgroundSelected' : 'background'} style={styles.toggle}>
          <ThemedText type="small">{owned ? '✓ Got it' : 'Mark as got it'}</ThemedText>
        </ThemedView>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  name: {
    flexShrink: 1,
  },
  details: {
    gap: Spacing.two,
  },
  dupe: {
    gap: Spacing.half,
  },
  safety: {
    color: '#B4493B',
  },
  toggle: {
    alignSelf: 'flex-start',
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
  },
  pressed: {
    opacity: 0.7,
  },
});
