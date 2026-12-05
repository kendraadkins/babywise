/**
 * The connection to Supabase, which handles Google sign-in and saves each
 * user's checklist and budget.
 *
 * The two values below come from your `.env.local` file (never commit that
 * file). See docs/SETUP-LOGIN.md for where to find them.
 *
 * If they are missing, `supabase` is `null` and the app still runs, but only
 * in "look around without an account" mode.
 */
import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

import { sessionStorage } from './session-storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabase =
  supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey, {
        auth: {
          storage: sessionStorage,
          autoRefreshToken: true,
          persistSession: true,
          // On the web, Google sends the user back to the site with a code in
          // the address bar, and Supabase reads it from there automatically.
          detectSessionInUrl: Platform.OS === 'web',
          // "PKCE" is the secure sign-in flow recommended for mobile apps.
          flowType: 'pkce',
        },
      })
    : null;

/** The name of the table that stores each user's list (see supabase/schema.sql). */
export const USER_LISTS_TABLE = 'user_lists';
