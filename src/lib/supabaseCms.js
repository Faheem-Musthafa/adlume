import { CMS_SECTION_KEYS, createSectionSeedRows, mergeCmsContent } from './cmsSections';
import { isSupabaseConfigured, supabase } from './supabaseClient';

function ensureClient() {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  return supabase;
}

function sanitizeFileName(fileName) {
  return fileName
    .toLowerCase()
    .replace(/[^a-z0-9.-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function fetchCmsContent() {
  if (!isSupabaseConfigured) {
    return null;
  }

  const client = ensureClient();
  const { data, error } = await client
    .from('cms_sections')
    .select('key, content')
    .in('key', CMS_SECTION_KEYS);

  if (error) {
    throw error;
  }

  return mergeCmsContent(data ?? []);
}

export async function ensureCmsSections() {
  const client = ensureClient();
  const { data, error } = await client
    .from('cms_sections')
    .select('key')
    .in('key', CMS_SECTION_KEYS);

  if (error) {
    throw error;
  }

  const existingKeys = new Set((data ?? []).map((row) => row.key));
  const missingRows = createSectionSeedRows().filter((row) => !existingKeys.has(row.key));

  if (missingRows.length > 0) {
    const { error: insertError } = await client.from('cms_sections').insert(missingRows);

    if (insertError) {
      throw insertError;
    }
  }
}

export async function saveCmsSection(key, content) {
  const client = ensureClient();
  const { error } = await client.from('cms_sections').upsert(
    {
      key,
      content,
    },
    { onConflict: 'key' },
  );

  if (error) {
    throw error;
  }
}

export async function createLeadSubmission(payload) {
  const client = ensureClient();
  const { error } = await client.from('lead_submissions').insert(payload);

  if (error) {
    throw error;
  }
}

export async function fetchLeadSubmissions() {
  const client = ensureClient();
  const { data, error } = await client
    .from('lead_submissions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function updateLeadSubmission(id, updates) {
  const client = ensureClient();
  const { error } = await client
    .from('lead_submissions')
    .update(updates)
    .eq('id', id);

  if (error) {
    throw error;
  }
}

export async function signInAdmin(email, password) {
  const client = ensureClient();
  const { data, error } = await client.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return data;
}

export async function signOutAdmin() {
  const client = ensureClient();
  const { error } = await client.auth.signOut();

  if (error) {
    throw error;
  }
}

export async function getAuthenticatedUser() {
  if (!isSupabaseConfigured) {
    return null;
  }

  const client = ensureClient();
  const { data, error } = await client.auth.getUser();

  if (error) {
    throw error;
  }

  return data.user;
}

export function subscribeToAuthChanges(callback) {
  const client = ensureClient();
  const { data } = client.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });

  return data.subscription;
}

export async function currentUserIsAdmin() {
  const client = ensureClient();
  const { data, error } = await client.rpc('is_admin');

  if (error) {
    throw error;
  }

  return Boolean(data);
}

export async function hasAdminUsers() {
  const client = ensureClient();
  const { data, error } = await client.rpc('has_admin_users');

  if (error) {
    throw error;
  }

  return Boolean(data);
}

export async function claimAdminAccess(user) {
  const client = ensureClient();
  const { error } = await client.from('admin_users').insert({
    user_id: user.id,
    email: user.email,
  });

  if (error) {
    throw error;
  }
}

/* ─── Client Feedbacks ────────────────────────────────────────── */
export async function submitClientFeedback(payload) {
  const client = ensureClient();
  const { error } = await client.from('client_feedbacks').insert(payload);
  if (error) throw error;
}

export async function fetchClientFeedbacks() {
  const client = ensureClient();
  const { data, error } = await client
    .from('client_feedbacks')
    .select('id, client_name, client_role, company, project, rating, quote, published, created_at')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function updateClientFeedback(id, updates) {
  const client = ensureClient();
  const { error } = await client
    .from('client_feedbacks')
    .update(updates)
    .eq('id', id);
  if (error) throw error;
}

export async function deleteClientFeedback(id) {
  const client = ensureClient();
  const { error } = await client
    .from('client_feedbacks')
    .delete()
    .eq('id', id);
  if (error) throw error;
}

export async function uploadCmsAsset(file, folder = 'uploads') {
  const client = ensureClient();
  const filePath = `${folder}/${Date.now()}-${sanitizeFileName(file.name)}`;
  const { data, error } = await client.storage.from('cms-media').upload(filePath, file, {
    upsert: true,
    cacheControl: '3600',
  });

  if (error) {
    throw error;
  }

  const {
    data: { publicUrl },
  } = client.storage.from('cms-media').getPublicUrl(data.path);

  return {
    path: data.path,
    url: publicUrl,
  };
}
