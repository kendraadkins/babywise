import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Palette, Radius, Spacing } from '@/constants/theme';
import { firstName, useAuth } from '@/state/auth-context';
import { useChecklist } from '@/state/checklist-context';

/**
 * The cute header at the top of each tab: the bird mascot, a title,
 * a friendly greeting, and a sign-out button.
 */
export function AppHeader({ title, subtitle }: { title: string; subtitle: string }) {
  const { user, isGuest, signOut } = useAuth();
  const { syncError } = useChecklist();
  const name = firstName(user);

  return (
    <View style={styles.wrapper}>
      <View style={styles.topRow}>
        <ThemedText type="small" themeColor="textSecondary">
          {name ? `Hi, ${name} 💕` : isGuest ? 'Just looking around 💕' : 'Hi there 💕'}
        </ThemedText>
        <Pressable onPress={signOut} accessibilityRole="button" style={styles.signOut}>
          <ThemedText type="small" style={{ color: Palette.roseDark }}>
            {isGuest ? 'Sign in' : 'Sign out'}
          </ThemedText>
        </Pressable>
      </View>

      <View style={styles.banner}>
        <View style={styles.bannerText}>
          <ThemedText type="subtitle">{title}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {subtitle}
          </ThemedText>
        </View>
        <Image
          source={require('@/assets/images/bird-header.png')}
          style={styles.bird}
          contentFit="contain"
          accessibilityLabel="A little bird carrying a baby"
        />
      </View>

      {isGuest && (
        <ThemedText type="small" style={styles.notice}>
          You&apos;re not signed in, so your list won&apos;t be saved.
        </ThemedText>
      )}
      {syncError && (
        <ThemedText type="small" style={[styles.notice, styles.error]}>
          {syncError}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.two,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  signOut: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.pill,
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.pink,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDE3EC',
    borderRadius: Radius.card,
    paddingLeft: Spacing.four,
    paddingVertical: Spacing.two,
    overflow: 'hidden',
  },
  bannerText: {
    flex: 1,
    gap: Spacing.one,
  },
  bird: {
    width: 120,
    height: 120,
  },
  notice: {
    backgroundColor: Palette.butter,
    color: Palette.butterDark,
    padding: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Radius.small,
    overflow: 'hidden',
  },
  error: {
    backgroundColor: '#FBE0E2',
    color: Palette.danger,
  },
});
