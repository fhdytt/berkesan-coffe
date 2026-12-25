/**
 * Daftar terpusat endpoint REST API Berkesan Coffee Backend (Railway).
 * Selalu gunakan konstanta ini dengan helper apiFetch() dari ./client.js.
 */
export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    PROFILE: '/api/auth/profile',
    REGISTER: '/api/auth/register',
    USERS: '/api/auth/users',
  },
  MENU: {
    LIST_PUBLIC: '/api/menu',
    LIST_ADMIN_ALL: '/api/menu/admin/all',
    BY_ID: (id) => `/api/menu/${id}`,
    TOGGLE: (id) => `/api/menu/${id}/toggle`,
  },
  ORDER: {
    CREATE: '/api/order', // payment_method: 'cash' | 'qris' | 'transfer' | 'va' | 'ewallet' | 'debit' | 'credit'
    BY_ID: (id) => `/api/order/${id}`,
    LIST: '/api/order',
    TODAY_SUMMARY: '/api/order/today/summary',
    UPDATE_STATUS: (id) => `/api/order/${id}/status`,
    BY_TABLE: (tableId) => `/api/order/table/${tableId}`,
  },
  KASIR: {
    ORDERS: '/api/kasir/orders',
    ORDER_DETAIL: (id) => `/api/kasir/orders/${id}`,
    LOOKUP: (code) => `/api/kasir/orders/lookup?code=${encodeURIComponent(code)}`,
    UPDATE_STATUS: (id) => `/api/kasir/orders/${id}/status`,
    PAYMENT: (id) => `/api/kasir/orders/${id}/payment`,
    CANCEL: (id) => `/api/kasir/orders/${id}/cancel`,
    QUEUE: '/api/kasir/queue',
    HISTORY: '/api/kasir/history',
    PENDING: '/api/kasir/pending',
  },
  DASHBOARD: {
    STATS: '/api/dashboard/stats',
    REKAP: (month, year) => `/api/dashboard/rekap?month=${month}&year=${year}`,
    LAPORAN: '/api/dashboard/laporan',
    ANTREAN: '/api/dashboard/antrean',
    KATEGORI: '/api/dashboard/kategori',
    KATEGORI_BY_ID: (id) => `/api/dashboard/kategori/${id}`,
    MENU: '/api/dashboard/menu',
    MENU_BY_ID: (id) => `/api/dashboard/menu/${id}`,
    MEJA: '/api/dashboard/meja',
    MEJA_BY_ID: (id) => `/api/dashboard/meja/${id}`,
    MEJA_TOGGLE: (id) => `/api/dashboard/meja/${id}/toggle`,
    USERS: '/api/dashboard/users',
    USER_BY_ID: (id) => `/api/dashboard/users/${id}`,
  },
}
