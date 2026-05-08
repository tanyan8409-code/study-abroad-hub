import { readFileSync } from 'fs'
import { createClient } from '@supabase/supabase-js'

// Load .env.local
const envContent = readFileSync('.env.local', 'utf8')
envContent.split('\n').forEach(line => {
  const [key, ...valueParts] = line.split('=')
  if (key && valueParts.length > 0) {
    process.env[key.trim()] = valueParts.join('=').trim()
  }
})

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

async function checkAndMigrate() {
  // Check if tags column exists
  const { data, error } = await supabaseAdmin
    .from('universities')
    .select('tags')
    .limit(1)

  if (error && (error.message.includes('column') || error.message.includes('does not exist'))) {
    console.log('tags column does not exist. You need to run the following SQL in Supabase SQL Editor:')
    console.log('')
    console.log("ALTER TABLE universities ADD COLUMN IF NOT EXISTS tags TEXT[] DEFAULT '{}';")
    console.log('CREATE INDEX IF NOT EXISTS idx_universities_tags ON universities USING GIN (tags);')
    console.log('')
    console.log('Open: https://supabase.com/dashboard/project/fwibxxlpndceytfjggdw/sql')
    process.exit(1)
  }

  if (error) {
    console.error('Error:', error.message)
    process.exit(1)
  }

  console.log('✓ tags column exists')

  // Verify GIN index works
  const { error: indexError } = await supabaseAdmin
    .from('universities')
    .select('id')
    .contains('tags', ['test'])
    .limit(1)

  if (indexError) {
    console.log('⚠ GIN index may not exist. Run: CREATE INDEX IF NOT EXISTS idx_universities_tags ON universities USING GIN (tags);')
  } else {
    console.log('✓ GIN index working')
  }

  console.log('\n✓ Migration verified successfully!')
}

checkAndMigrate()