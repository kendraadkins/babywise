import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { cheapestPrice, formatPrice, ITEMS, type Priority } from '@/data/items';
import { useChecklist } from '@/state/checklist-context';

function totals(priority: Priority, have: Set<string>) {
  const items = ITEMS.filter((i) => i.priority === priority && !have.has(i.id));
  return {
    count: items.length,
    typical: items.reduce((sum, i) => sum + i.typicalPrice, 0),
    cheapest: items.reduce((sum, i) => sum + cheapestPrice(i), 0),
  };
}

function TotalCard({ title, priority }: { title: string; priority: Priority }) {
  const { have } = useChecklist();
  const t = totals(priority, have);
  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="smallBold">
        {title} ({t.count} left to get)
      </ThemedText>
      <View style={styles.row}>
        <ThemedText type="small">Popular picks</ThemedText>
        <ThemedText type="small">{formatPrice(t.typical)}</ThemedText>
      </View>
      <View style={styles.row}>
        <ThemedText type="small">Cheaper options</ThemedText>
        <ThemedText type="smallBold">{formatPrice(t.cheapest)}</ThemedText>
      </View>
      <ThemedText type="small" themeColor="textSecondary">
        You could save about {formatPrice(t.typical - t.cheapest)}.
      </ThemedText>
    </ThemedView>
  );
}

export default function BudgetScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="subtitle">Budget</ThemedText>
          <ThemedText themeColor="textSecondary">
            Rough totals for what you still need. Items you mark as &quot;got it&quot; drop off.
          </ThemedText>
          <TotalCard title="Must-haves" priority="must-have" />
          <TotalCard title="Nice to have" priority="nice-to-have" />
          <ThemedText type="small" themeColor="textSecondary">
            Prices are rough estimates for planning, not quotes.
          </ThemedText>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  safeArea: {
    flex: 1,
    maxWidth: MaxContentWidth,
  },
  content: {
    padding: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.four,
    gap: Spacing.three,
  },
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
