// ============================================================================
// BALAGHI | بَلاغي — Administrator Authentication & RBAC Guard (ES6+)
// Enforces database-backed `profiles.role = 'admin'` with no public signup.
// ============================================================================

import { initPublicShell } from './app.js';
import { getDict } from './i18n.js';
import { getSupabaseClient, isSupabaseConfigured } from './supabase.js';

async function fetchVerifiedAdminProfile(userId) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, email, role, created_at')
    .eq('id', userId)
    .maybeSingle();

  if (error || !data || data.role !== 'admin') {
    return null;
  }
  return data;
}

/**
 * Protect admin pages: verifies Supabase Auth session and database-backed admin role.
 * Redirects unauthorized visitors to login.html.
 */
export async function requireAdminSession() {
  if (!isSupabaseConfigured()) {
    window.location.replace('login.html');
    return null;
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.getSession();
    const user = data?.session?.user;

    if (error || !user) {
      window.location.replace('login.html');
      return null;
    }

    const profile = await fetchVerifiedAdminProfile(user.id);
    if (!profile) {
      await supabase.auth.signOut();
      window.location.replace('login.html');
      return null;
    }

    return { user, profile };
  } catch {
    window.location.replace('login.html');
    return null;
  }
}

export async function signOutAdmin() {
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    await supabase.auth.signOut();
  }
  window.location.replace('login.html');
}

function initLoginPage() {
  initPublicShell();

  const form = document.getElementById('admin-login-form');
  if (!form) return;

  const alertBox = document.getElementById('login-alert');
  const alertMsg = document.getElementById('login-alert-msg');
  const submitBtn = document.getElementById('login-submit-btn');
  const submitText = document.getElementById('login-submit-text');
  const spinner = document.getElementById('login-spinner');

  const showError = (msg) => {
    if (alertMsg) alertMsg.textContent = msg;
    alertBox?.classList.remove('hidden');
  };

  // Redirect automatically if already signed in as admin
  if (isSupabaseConfigured()) {
    const supabase = getSupabaseClient();
    supabase.auth.getSession().then(async ({ data }) => {
      const user = data?.session?.user;
      if (!user) return;
      const profile = await fetchVerifiedAdminProfile(user.id);
      if (profile) {
        window.location.replace('dashboard.html');
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    alertBox?.classList.add('hidden');
    const dict = getDict();

    if (!isSupabaseConfigured()) {
      showError(dict.reportForm.configError);
      return;
    }

    const email = (document.getElementById('admin_email')?.value || '').trim();
    const password = document.getElementById('admin_password')?.value || '';

    if (!email || !password) {
      showError(dict.admin.invalidCredentials);
      return;
    }

    submitBtn.disabled = true;
    spinner?.classList.remove('hidden');
    if (submitText) submitText.textContent = dict.admin.signingIn;

    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      if (error || !data?.user) {
        showError(dict.admin.invalidCredentials);
        return;
      }

      const profile = await fetchVerifiedAdminProfile(data.user.id);
      if (!profile) {
        await supabase.auth.signOut();
        showError(dict.admin.unauthorizedRole);
        return;
      }

      window.location.replace('dashboard.html');
    } catch {
      showError(dict.admin.invalidCredentials);
    } finally {
      submitBtn.disabled = false;
      spinner?.classList.add('hidden');
      if (submitText) submitText.textContent = getDict().admin.signInBtn;
    }
  });
}

if (typeof document !== 'undefined' && document.body?.dataset.page === 'admin-login') {
  initLoginPage();
}
