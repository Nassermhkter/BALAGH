// ============================================================================
// BALAGH | بَلاغ — Supabase Client, Public RPC & Private Storage Upload (ES6+)
// Uses official @supabase/supabase-js ES module (no service_role key in browser).
// ============================================================================

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { buildAttachmentStoragePath, validateAttachmentFile } from './app.js';

const BUCKET_NAME = 'report-attachments';
let clientInstance = null;

export function getSupabaseConfig() {
  const cfg = (typeof window !== 'undefined' && window.BALAGH_CONFIG) || {};
  return {
    url: String(cfg.SUPABASE_URL || '').trim(),
    anonKey: String(cfg.SUPABASE_ANON_KEY || '').trim(),
  };
}

export function isSupabaseConfigured() {
  const { url, anonKey } = getSupabaseConfig();
  return url.startsWith('https://') && anonKey.length > 0;
}

export function getSupabaseClient() {
  if (!isSupabaseConfigured()) {
    throw new Error('SUPABASE_NOT_CONFIGURED');
  }
  if (!clientInstance) {
    const { url, anonKey } = getSupabaseConfig();
    clientInstance = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
  return clientInstance;
}

/**
 * Upload an image to the private `report-attachments` bucket with real XHR
 * byte-level upload progress reporting.
 */
export function uploadReportAttachment(file, onProgress) {
  if (!isSupabaseConfigured()) {
    return Promise.reject(new Error('SUPABASE_NOT_CONFIGURED'));
  }

  const check = validateAttachmentFile(file);
  if (!check.valid) {
    return Promise.reject(new Error(check.error));
  }

  const { url, anonKey } = getSupabaseConfig();
  const objectPath = buildAttachmentStoragePath(file.name);
  const encodedPath = objectPath
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  const endpoint = `${url.replace(/\/$/, '')}/storage/v1/object/${BUCKET_NAME}/${encodedPath}`;

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint, true);
    xhr.setRequestHeader('apikey', anonKey);
    xhr.setRequestHeader('Authorization', `Bearer ${anonKey}`);
    xhr.setRequestHeader('x-upsert', 'false');
    xhr.setRequestHeader('Content-Type', file.type);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && typeof onProgress === 'function') {
        const pct = Math.min(100, Math.round((event.loaded / event.total) * 100));
        onProgress(pct);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        if (typeof onProgress === 'function') onProgress(100);
        resolve(objectPath);
      } else {
        reject(new Error(`UPLOAD_FAILED_${xhr.status}`));
      }
    };

    xhr.onerror = () => reject(new Error('UPLOAD_NETWORK_ERROR'));
    xhr.send(file);
  });
}

/**
 * Submit a public report via `submit_public_report` RPC so the reporter receives
 * their unique reference_number without granting SELECT RLS on public.reports.
 */
export async function submitPublicReport(payload) {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase.rpc('submit_public_report', {
    p_full_name: payload.full_name,
    p_phone: payload.phone,
    p_email: payload.email && payload.email.length > 0 ? payload.email : null,
    p_category: payload.category,
    p_location: payload.location,
    p_description: payload.description,
    p_image_path: payload.image_path || null,
  });

  if (error) throw error;

  const row = Array.isArray(data) ? data[0] : data;
  if (!row || !row.reference_number) {
    throw new Error('MISSING_REFERENCE_NUMBER');
  }

  return row;
}

export async function submitContactMessage(payload) {
  const supabase = getSupabaseClient();
  const { error } = await supabase.from('contact_messages').insert({
    full_name: payload.full_name,
    email: payload.email,
    phone: payload.phone && payload.phone.length > 0 ? payload.phone : null,
    subject: payload.subject,
    message: payload.message,
    status: 'unread',
  });

  if (error) throw error;
}


/** Create a time-limited link for a private report attachment. */
export async function createReportAttachmentLink(path) {
  if (!path) return null;
  const { data, error } = await getSupabaseClient().storage.from(BUCKET_NAME).createSignedUrl(path, 60 * 60 * 24 * 7);
  if (error) throw error;
  return data?.signedUrl || null;
}
