import { ActivityIndicator, View } from 'react-native';
import { DefaultTheme, ThemeProvider } from 'expo-router';

import AppTabs from '@/components/app-tabs';
import { SignInScreen } from '@/components/sign-in-screen';
import { Palette } from '@/constants/theme';
import { AuthProvider, useAuth } from '@/state/auth-context';
import { ChecklistProvider } from '@/state/checklist-context';

// Tell the navigation library to use our soft colors behind every screen.
const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: Palette.blush, primary: Palette.rose },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={theme}>
      <AuthProvider>
        <SignedInOnly />
      </AuthProvider>
    </ThemeProvider>
  );
}

/** Shows the welcome screen until someone signs in (or picks "look around"). */
function SignedInOnly() {
  const { user, isGuest, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Palette.blush }}>
        <ActivityIndicator color={Palette.rose} />
      </View>
    );
  }

  if (!user && !isGuest) return <SignInScreen />;

  // `key` gives each account a fresh list, so nothing leaks between users.
  return (
    <ChecklistProvider key={user?.id ?? 'guest'}>
      <AppTabs />
    </ChecklistProvider>
  );
}
