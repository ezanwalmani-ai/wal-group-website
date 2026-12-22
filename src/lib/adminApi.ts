import { supabase } from './supabase';

/**
 * Retrieves the active Supabase access token (in memory from Supabase Auth)
 * and sends authenticated requests to protected /api/* admin endpoints.
 */
export async function adminFetch(
  input: RequestInfo | URL,
  init: RequestInit = {},
  explicitToken?: string
): Promise<Response> {
  let token = explicitToken;
  if (!token) {
    try {
      const { data } = await supabase.auth.getSession();
      token = data.session?.access_token;
    } catch {
      // ignore — server will enforce 401 if no valid token is available
    }
  }

  const headers = new Headers(init.headers || {});
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  return fetch(input, {
    ...init,
    headers,
  });
}
