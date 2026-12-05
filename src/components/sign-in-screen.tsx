import { Image } from 'expo-image';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PillButton } from '@/components/pill-button';
import { ThemedText } from '@/components/themed-text';
import { AppConfig } from '@/constants/app-config';
import { Palette, Spacing } from '@/constants/theme';
import { useAuth } from '@/state/auth-context';

/** The welcome screen people see before they sign in. */
export function SignInScreen() {
  const { signInWithGoogle, continueAsGuest, loginAvailable } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onGoogle = async () => {
    setBusy(true);
    setError(null);
    try {
      await signInWithGoogle();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Image
          source={require('@/assets/images/bird-header.png')}
          style={styles.bird}
          contentFit="contain"
          accessibilityLabel="A little bird carrying a baby"
        />
        <ThemedText type="title" style={styles.center}>
          {AppConfig.name}
        </ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.center}>
          {AppConfig.tagline}
        </ThemedText>

        <View style={styles.buttons}>
          {loginAvailable ? (
            <PillButton
              label={busy ? 'Opening Google…' : 'Continue with Google'}
              onPress={onGoogle}
              disabled={busy}
            />
          ) : (
            <ThemedText type="small" style={styles.setupNote}>
              Google sign-in isn&apos;t set up yet. Follow docs/SETUP-LOGIN.md, then restart the app.
            </ThemedText>
          )}
          {busy && <ActivityIndicator color={Palette.rose} />}
          {error && (
            <ThemedText type="small" style={styles.error}>
              {error}
            </ThemedText>
          )}

          <Pressable onPress={continueAsGuest} accessibilityRole="button" style={styles.guest}>
            <ThemedText type="small" themeColor="textSecondary" style={styles.center}>
              Just look around (nothing is saved)
            </ThemedText>
          </Pressable>
        </View>

        <ThemedText type="small" themeColor="textSecondary" style={[styles.center, styles.fine]}>
          We only use your Google account to save your checklist and budget.
        </ThemedText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Palette.blush,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    width: '100%',
    maxWidth: 400,
    padding: Spacing.four,
    gap: Spacing.three,
    alignItems: 'stretch',
  },
  bird: {
    width: 220,
    height: 220,
    alignSelf: 'center',
  },
  center: {
    textAlign: 'center',
  },
  buttons: {
    gap: Spacing.three,
    marginTop: Spacing.four,
  },
  setupNote: {
    backgroundColor: Palette.butter,
    color: Palette.butterDark,
    padding: Spacing.three,
    borderRadius: 12,
    overflow: 'hidden',
    textAlign: 'center',
  },
  error: {
    color: Palette.danger,
    textAlign: 'center',
  },
  guest: {
    padding: Spacing.two,
  },
  fine: {
    marginTop: Spacing.four,
  },
});
