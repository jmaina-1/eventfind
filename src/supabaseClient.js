import { createClient } from '@supabase/supabase-js';
import { Auth, ThemeSupa } from '@supabase/auth-ui-react';

const supabaseUrl = 'https://ngwopxamxoirydktgaqq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5nd29weGFteG9pcnlka3RnYXFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk5OTI5MDIsImV4cCI6MjA2NTU2ODkwMn0.EqQcKegWqZ_XsNP_duwd-XD4ey7cqAIZ2gmSOv4YbfE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
