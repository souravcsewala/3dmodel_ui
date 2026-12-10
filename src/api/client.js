import { getApiBaseUrl } from '../config.js';

const API_BASE = getApiBaseUrl();

async function parseJson(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/api/health`);
  return parseJson(res);
}

export async function fetchSettings(viewerId = 'default') {
  const res = await fetch(`${API_BASE}/api/settings?viewerId=${encodeURIComponent(viewerId)}`);
  return parseJson(res);
}

export async function saveSettings(payload) {
  const res = await fetch(`${API_BASE}/api/settings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function fetchModelList() {
  const res = await fetch(`${API_BASE}/api/models`);
  return parseJson(res);
}

export async function deleteUploadedModel(filename) {
  const safe = encodeURIComponent(filename);
  const res = await fetch(`${API_BASE}/api/models/upload/${safe}`, { method: 'DELETE' });
  return parseJson(res);
}

export async function uploadModel(file, onProgress) {
  const form = new FormData();
  form.append('model', file);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_BASE}/api/models/upload`);
    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) resolve(data);
        else reject(new Error(data.message || 'Upload failed'));
      } catch {
        reject(new Error('Invalid server response'));
      }
    };
    xhr.onerror = () => reject(new Error('Network error during upload'));
    if (onProgress) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
      };
    }
    xhr.send(form);
  });
}