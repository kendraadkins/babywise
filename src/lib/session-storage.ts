/**
 * Where the login session is saved on iPhone and Android, so users stay
 * signed in after closing the app.
 *
 * This import adds a `localStorage` (like a web browser has) that is backed
 * by a tiny on-device database. It works in Expo Go.
 */
import 'expo-sqlite/localStorage/install';

export const sessionStorage = globalThis.localStorage;
