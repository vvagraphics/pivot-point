// lib/db.ts
import { createClient } from '@supabase/supabase-js';

// Use this for protected server-side operations (e.g., Webhooks)
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);