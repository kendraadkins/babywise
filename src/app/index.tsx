import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ItemCard } from '@/components/item-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { AppConfig } from '@/constants/app-config';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { ITEMS, PRIORITY_LABELS, type Priority } from '@/data/items';

const SECTIONS: Priority[] = ['must-have', 'nice-to-have', 'skip'];

export default function ChecklistScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="subtitle">{AppConfig.name}</ThemedText>
          <ThemedText themeColor="textSecondary">{AppConfig.tagline}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            Tap an item to see cheaper options.
          </ThemedText>

          {SECTIONS.map((priority) => (
            <View key={priority} style={styles.section}>
              <ThemedText type="smallBold">{PRIORITY_LABELS[priority]}</ThemedText>
              {ITEMS.filter((i) => i.priority === priority).map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </View>
          ))}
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
  section: {
    gap: Spacing.two,
    marginTop: Spacing.three,
  },
});
