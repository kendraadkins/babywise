/**
 * App-wide settings that are easy to change in one place.
 *
 * The app name lives here (and in app.json) so that renaming the app later
 * is a two-file change. See "Renaming the app" in the README.
 */
export const AppConfig = {
  name: 'Babywise',
  tagline: 'What you need, what is nice, and what costs less.',
} as const;
