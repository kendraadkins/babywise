import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { ItemCard } from '@/components/item-card';
import { ThemedText } from '@/components/themed-text';
import { AppConfig } from '@/constants/app-config';
import { BottomTabInset, MaxContentWidth, Palette, PriorityColors, Radius, Spacing } from '@/constants/theme';
import { ITEMS, PRIORITY_LABELS, type Priority } from '@/data/items';
import { useChecklist } from '@/state/checklist-context';

const SECTIONS: Priority[] = ['must-have', 'nice-to-have', 'skip'];

export default function ChecklistScreen() {
  const { have } = useChecklist();

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <AppHeader title="Checklist" subtitle={AppConfig.tagline} />

          {SECTIONS.map((priority) => {
            const items = ITEMS.filter((i) => i.priority === priority);
            const gotCount = items.filter((i) => have.has(i.id)).length;
            const colors = PriorityColors[priority];
            return (
              <View key={priority} style={styles.section}>
                <View style={[styles.sectionTitle, { backgroundColor: colors.background }]}>
                  <ThemedText type="heading" style={{ color: colors.text }}>
                    {colors.emoji} {PRIORITY_LABELS[priority]}
                  </ThemedText>
                  <ThemedText type="small" style={{ color: colors.text }}>
                    {gotCount}/{items.length} got
                  </ThemedText>
                </View>
                {items.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </View>
            );
          })}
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
  section: {
    gap: Spacing.three,
    marginTop: Spacing.three,
  },
  sectionTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.pill,
  },
});
