import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
    'https://lceaknusuelbrevzvkno.supabase.co',
    'REMOVED_SUPABASE_SERVICE_ROLE_KEY'
)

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
