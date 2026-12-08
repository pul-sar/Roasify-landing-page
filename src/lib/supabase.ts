import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const isBrowser = typeof window !== 'undefined';
const isHttps = isBrowser && window.location.protocol === 'https:';
const cookieDomain =
  isBrowser && window.location.hostname.endsWith('scaleflow.site')
    ? '; domain=.scaleflow.site'
    : '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: {
      getItem: (key: string): string | null => {
        if (!isBrowser) return null;
        const match = document.cookie
          .split('; ')
          .find((row) => row.startsWith(`${encodeURIComponent(key)}=`));
        return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null;
      },
      setItem: (key: string, value: string): void => {
        if (!isBrowser) return;
        const secureFlag = isHttps ? '; Secure' : '';
        document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(value)}; path=/${cookieDomain}; max-age=31536000; SameSite=Lax${secureFlag}`;
      },
      removeItem: (key: string): void => {
        if (!isBrowser) return;
        const secureFlag = isHttps ? '; Secure' : '';
        document.cookie = `${encodeURIComponent(key)}=; path=/${cookieDomain}; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax${secureFlag}`;
      },
    },
  },
});
