import { projectId, publicAnonKey } from './supabase/info';
import { getAccessToken } from './supabase/client';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-eff5cae8`;

// Helper function to make authenticated API calls
async function apiCall(endpoint: string, options: RequestInit = {}) {
  const accessToken = await getAccessToken();
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${accessToken || publicAnonKey}`,
    ...options.headers as Record<string, string>,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `API Error: ${response.statusText}`);
  }

  return response.json();
}

// ============================================
// ACCOUNTS API
// ============================================

export async function getAccounts() {
  const data = await apiCall('/accounts');
  return data.accounts || [];
}

export async function saveAccounts(accounts: any[]) {
  const data = await apiCall('/accounts', {
    method: 'POST',
    body: JSON.stringify({ accounts }),
  });
  return data.accounts;
}

// ============================================
// TRANSACTIONS API
// ============================================

export async function getTransactions() {
  const data = await apiCall('/transactions');
  return data.transactions || [];
}

export async function addTransaction(transaction: any) {
  const data = await apiCall('/transactions', {
    method: 'POST',
    body: JSON.stringify(transaction),
  });
  return data.transaction;
}

// ============================================
// SETTINGS API
// ============================================

export async function getSettings() {
  const data = await apiCall('/settings');
  return data.settings || {};
}

export async function updateSettings(settings: any) {
  const data = await apiCall('/settings', {
    method: 'PUT',
    body: JSON.stringify(settings),
  });
  return data.settings;
}

// ============================================
// GOALS API
// ============================================

export async function getGoals() {
  const data = await apiCall('/goals');
  return data.goals || [];
}

export async function saveGoals(goals: any[]) {
  const data = await apiCall('/goals', {
    method: 'POST',
    body: JSON.stringify({ goals }),
  });
  return data.goals;
}

// ============================================
// AUTH API
// ============================================

export async function signup(email: string, password: string, name: string) {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${publicAnonKey}`,
    },
    body: JSON.stringify({ email, password, name }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Kayıt başarısız');
  }

  return response.json();
}
