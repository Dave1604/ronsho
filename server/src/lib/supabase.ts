import { createClient } from '@supabase/supabase-js'
import ws from 'ws'

const supabaseUrl = process.env.SUPABASE_URL || ''
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

// Nothing here subscribes to Realtime, but supabase-js still builds a Realtime
// client on construction and throws under Node < 22, which has no native
// WebSocket. `ws` satisfies it at runtime; the cast is because supabase-js types
// the transport more narrowly than ws's actual constructor.
export const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  realtime: { transport: ws as any },
})
