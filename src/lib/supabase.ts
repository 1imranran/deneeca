import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type ServiceRequestInsert = {
  name: string;
  phone: string;
  district: string;
  issue: string;
  source_page: string;
  ip_hash: string;
};

let cachedClient: SupabaseClient | null = null;

export function getSupabaseAdminClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    return null;
  }

  if (cachedClient) {
    return cachedClient;
  }

  cachedClient = createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return cachedClient;
}

export type { ServiceRequestInsert };
