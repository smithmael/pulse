import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseInstance: SupabaseClient | null = null;

export const isSupabaseConfigured = () => {
  // We always have hardcoded defaults in getSupabase, so we consider it configured.
  return true;
};

export const getSupabase = () => {
  if (!supabaseInstance) {
    let url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    let key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    const defaultUrl = 'https://fkgzlqpkigkmlpgnztzr.supabase.co';
    const defaultKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZrZ3pscXBraWdrbWxwZ256dHpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI1MzgxMTIsImV4cCI6MjA4ODExNDExMn0.UzGh-UhMO349u28kPmpFyB5Bx9AeW7o7CRTeKFmHwbg';

    if (!url || url === 'https://placeholder.supabase.co' || url === 'https://your-project.supabase.co' || url === 'your-supabase-url' || !url.startsWith('http')) {
      url = defaultUrl;
    }
    if (!key || key === 'placeholder' || key === 'your-anon-key' || key === 'your-supabase-anon-key') {
      key = defaultKey;
    }
    
    supabaseInstance = createClient(url, key);
  }
  return supabaseInstance;
};

// Use a proxy to maintain the 'supabase' export while delaying initialization
export const supabase = new Proxy({} as SupabaseClient, {
  get: (target, prop, receiver) => {
    const instance = getSupabase();
    return Reflect.get(instance, prop, receiver);
  }
});
