import { createClient } from '@supabase/supabase-js'

// IMPORTANT: Replace with your own Supabase URL and Anon Key
// const supabaseUrl = 'YOUR_SUPABASE_URL'
// const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY'

const supabaseUrl='https://nvecbdxbmqggijisqpnw.supabase.co'
const supabaseAnonKey='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52ZWNiZHhibXFnZ2lqaXNxcG53Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTczMTQxNDksImV4cCI6MjA3Mjg5MDE0OX0.9Lny8UPSpzQ9WATezoHFGdM04B8RnBBwcA-CoYt4E5A'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

