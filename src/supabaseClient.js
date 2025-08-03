import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vyldwxdonwjeqtwwyyrd.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5bGR3eGRvbndqZXF0d3d5eXJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyMTE2NjcsImV4cCI6MjA2OTc4NzY2N30.VEGL-V66pd2e_POcFV5sMpjV3PB4UpiEH5D7ndBgWow'

export const supabase = createClient(supabaseUrl, supabaseKey)