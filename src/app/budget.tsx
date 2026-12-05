import { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import {
  BottomTabInset,
  CardShadow,
  Fonts,
  MaxContentWidth,
  Palette,
  PriorityColors,
  Radius,
  Spacing,
} from '@/constants/theme';
import { cheapestPrice, formatPrice, ITEMS, type Priority } from '@/data/items';
import { useChecklist } from '@/state/checklist-context';

/** Adds up the items in one section that the user doesn't have yet. */
function totals(priority: Priority, have: Set<string>) {
  const items = ITEMS.filter((i) => i.priority === priority && !have.has(i.id));
  return {
    count: items.length,
    typical: items.reduce((sum, i) => sum + i.typicalPrice, 0),
    cheapest: items.reduce((sum, i) => sum + cheapestPrice(i), 0),
  };
}

/** Where the user types their budget, plus how it compares to the must-haves. */
function BudgetCard() {
  const { have, budget, setBudget } = useChecklist();
  const [text, setText] = useState(budget === null ? '' : String(budget));
  const mustHaves = totals('must-have', have).cheapest;

  // Keep only digits (and a dot) so "$1,200" becomes 1200.
  const typed = Number(text.replace(/[^0-9.]/g, ''));
  const changed = (text === '' ? null : typed) !== budget;

  const save = () => setBudget(text === '' || Number.isNaN(typed) ? null : typed);

  const left = budget === null ? 0 : budget - mustHaves;
  const used = budget ? Math.min(mustHaves / budget, 1) : 0;

  return (
    <View style={styles.card}>
      <ThemedText type="heading">💰 My budget</ThemedText>
      <View style={styles.inputRow}>
        <ThemedText type="subtitle" style={{ color: Palette.roseDark }}>
          $
        </ThemedText>
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={save}
          onBlur={save}
          placeholder="e.g. 1500"
          placeholderTextColor={Palette.mauve}
          keyboardType="decimal-pad"
          returnKeyType="done"
          style={styles.input}
          accessibilityLabel="Your total budget in dollars"
        />
        {changed && <PillButton label="Save" onPress={save} />}
      </View>

      {budget !== null && (
        <>
          <View style={styles.barTrack}>
            <View
              style={[
                styles.barFill,
                { width: `${used * 100}%`, backgroundColor: left >= 0 ? Palette.rose : Palette.danger },
              ]}
            />
          </View>
          <ThemedText type="small" themeColor="textSecondary">
            The must-haves you still need cost about {formatPrice(mustHaves)} if you pick the cheaper
            options.
          </ThemedText>
          <ThemedText type="smallBold" style={{ color: left >= 0 ? Palette.mintDark : Palette.danger }}>
            {left >= 0
              ? `You'd have about ${formatPrice(left)} left for nice-to-haves. 🎉`
              : `That's about ${formatPrice(-left)} over your budget. Try the cheaper options or ask family to help.`}
          </ThemedText>
        </>
      )}
    </View>
  );
}

function TotalCard({ title, priority }: { title: string; priority: Priority }) {
  const { have } = useChecklist();
  const t = totals(priority, have);
  const colors = PriorityColors[priority];
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <ThemedText type="heading">
          {colors.emoji} {title}
        </ThemedText>
        <View style={[styles.chip, { backgroundColor: colors.background }]}>
          <ThemedText type="small" style={{ color: colors.text }}>
            {t.count} left to get
          </ThemedText>
        </View>
      </View>
      <View style={styles.row}>
        <ThemedText type="small" themeColor="textSecondary">
          Popular picks
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {formatPrice(t.typical)}
        </ThemedText>
      </View>
      <View style={styles.row}>
        <ThemedText type="smallBold">Cheaper options</ThemedText>
        <ThemedText type="smallBold">{formatPrice(t.cheapest)}</ThemedText>
      </View>
      <ThemedText type="small" style={styles.savings}>
        You could save about {formatPrice(t.typical - t.cheapest)} ✨
      </ThemedText>
    </View>
  );
}

export default function BudgetScreen() {
  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <AppHeader
            title="Budget"
            subtitle="Rough totals for what you still need. Items you mark as “got it” drop off."
          />
          <BudgetCard />
          <TotalCard title="Must-haves" priority="must-have" />
          <TotalCard title="Nice to have" priority="nice-to-have" />
          <ThemedText type="small" themeColor="textSecondary">
            Prices are rough estimates for planning, not quotes.
          </ThemedText>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: Palette.blush,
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
    borderRadius: Radius.card,
    gap: Spacing.two,
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.line,
    ...CardShadow,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  chip: {
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two + 2,
    borderRadius: Radius.pill,
  },
  savings: {
    color: Palette.mintDark,
    backgroundColor: Palette.mint,
    padding: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.small,
    overflow: 'hidden',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  input: {
    flex: 1,
    minWidth: 0, // lets the box shrink to fit on narrow screens
    fontFamily: Fonts.rounded,
    fontSize: 20,
    fontWeight: 600,
    color: Palette.plum,
    backgroundColor: Palette.blush,
    borderRadius: Radius.small,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: Palette.line,
  },
  barTrack: {
    height: 12,
    borderRadius: Radius.pill,
    backgroundColor: Palette.blush,
    overflow: 'hidden',
    marginTop: Spacing.one,
  },
  barFill: {
    height: '100%',
    borderRadius: Radius.pill,
  },
});
