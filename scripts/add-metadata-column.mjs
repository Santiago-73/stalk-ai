import { createClient } from '@supabase/supabase-js'

// Usage: node --env-file=.env.local scripts/add-metadata-column.mjs
const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!url || !serviceRoleKey) {
    console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
    process.exit(1)
}

const supabase = createClient(url, serviceRoleKey)

// Try inserting with metadata field to see if it exists
const { error } = await supabase.rpc('exec_sql', {
    sql: 'ALTER TABLE digests ADD COLUMN IF NOT EXISTS metadata jsonb DEFAULT null;'
}).catch(() => ({ error: { message: 'rpc not available' } }))

if (error) {
    // Fallback: try a dummy update to see if column exists
    const testInsert = await supabase
        .from('digests')
        .select('metadata')
        .limit(1)

    if (testInsert.error?.message?.includes('column') || testInsert.error?.message?.includes('metadata')) {
        console.log('❌ metadata column does not exist yet - needs manual migration')
        console.log('\nRun this SQL in the Supabase Dashboard SQL Editor:')
        console.log('ALTER TABLE digests ADD COLUMN IF NOT EXISTS metadata jsonb DEFAULT null;')
    } else {
        console.log('✅ metadata column already exists or was added!')
    }
} else {
    console.log('✅ metadata column added successfully!')
}
