/**
 * Mengambil CSRF token dari meta tag.
 * Jika komponen berada di dalam iframe, coba ambil dari parent.
 * @returns {string|null}
 */
export function getCsrfToken() {
  // Coba dari dokumen saat ini
  let token = document.querySelector('meta[name="csrf-token"]')?.content;
  if (!token && window.parent) {
    token = window.parent.document.querySelector('meta[name="csrf-token"]')?.content;
  }
  return token;
}

/**
 * Membersihkan objek dari nilai kosong (null, undefined, string kosong).
 * @param {Object} obj - Objek yang akan dibersihkan
 * @param {Array<string>} keepKeys - Kunci yang tetap dipertahankan meskipun kosong (misal page, per_page)
 * @returns {Object}
 */
export function cleanObject(obj, keepKeys = []) {
  const result = {};
  Object.entries(obj).forEach(([key, value]) => {
    if (keepKeys.includes(key)) {
      result[key] = value;
    } else if (value !== undefined && value !== null && value !== '') {
      result[key] = value;
    }
  });
  return result;
}

/**
 * Fetch dengan CSRF token otomatis.
 * @param {string} url - Endpoint URL
 * @param {Object} options - Opsi fetch (method, headers, body, dll)
 * @returns {Promise<any>} - Respons JSON
 */
export async function fetchWithCSRF(url, options = {}) {
  const csrfToken = getCsrfToken();
  const defaultOptions = {
    method: 'POST',
    credentials: 'include',
    headers: {
      'X-CSRF-TOKEN': csrfToken,
      'Content-Type': 'application/json',
    },
  };
  const merged = { ...defaultOptions, ...options };
  if (merged.body && typeof merged.body !== 'string') {
    merged.body = JSON.stringify(merged.body);
  }
  const response = await fetch(url, merged);
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Network response was not ok');
  }
  return response.json();
}