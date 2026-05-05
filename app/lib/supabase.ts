import { createClient } from '@supabase/supabase-js';

// שליפת הנתונים מה-env
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';

// אם חסר נתון, המערכת תתריע בטרמינל
if (!supabaseUrl || !supabaseKey) {
  console.error("Critical: Supabase credentials are missing!");
}

export const supabase = createClient(supabaseUrl, supabaseKey);