import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = 'http://127.0.0.1:54321/rest/v1/';
const supabaseAnonKey = process.env.SUPABASE_KEY;
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
