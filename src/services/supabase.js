
import { createClient } from '@supabase/supabase-js'
export const supabaseUrl = 'https://tgqzqnidretzjsfmkktb.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRncXpxbmlkcmV0empzZm1ra3RiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE0NTI5NjIsImV4cCI6MjA2NzAyODk2Mn0.66RYcov9oclxo9Z5dTl5VdTZvCqgUWXHG7O_UF0id88"
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase