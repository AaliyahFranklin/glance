import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { supabaseUrl, supabaseKey } from './config/config.js'
export const supabase = createClient(supabaseUrl, supabaseKey)