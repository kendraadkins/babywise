/**
 * On the web, the browser's own localStorage keeps the login session.
 * (While the site is being pre-built on a server there is no browser,
 * so this is `undefined` there, and Supabase falls back to memory.)
 */
export const sessionStorage = typeof window === 'undefined' ? undefined : window.localStorage;
