const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000";

export async function apiGet(path) {
  const res = await fetch(`${API_BASE}${path}`);
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`GET ${path} failed (${res.status}): ${text || res.statusText}`);
  }
  return text ? JSON.parse(text) : {};
}

export async function apiPost(path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`POST ${path} failed (${res.status}): ${text || res.statusText}`);
  }
  return text ? JSON.parse(text) : {};
}

