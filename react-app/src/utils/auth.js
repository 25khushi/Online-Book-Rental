function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getCurrentUser() {
  return readJson("currentUser", null);
}

export function logout() {
  localStorage.removeItem("currentUser");
  window.dispatchEvent(new Event("auth:changed"));
}

export function registerUser({ name, email, mobile, password }) {
  const users = readJson("users", []);
  const exists = users.some((u) => (u.email || "").toLowerCase() === email.toLowerCase());
  if (exists) {
    return { ok: false, error: "Account already exists with this email" };
  }
  const newUser = {
    id: `${Date.now()}`,
    name,
    email,
    mobile,
    password,
    provider: "local",
  };
  users.unshift(newUser);
  writeJson("users", users);
  return { ok: true };
}

export function loginWithEmail({ email, password }) {
  const users = readJson("users", []);
  const user = users.find((u) => (u.email || "").toLowerCase() === email.toLowerCase());
  if (!user) return { ok: false, error: "No account found for this email" };
  if (user.password !== password) return { ok: false, error: "Incorrect password" };
  writeJson("currentUser", { id: user.id, name: user.name, email: user.email, provider: user.provider });
  window.dispatchEvent(new Event("auth:changed"));
  return { ok: true };
}

export function loginWithProvider(provider, { email } = {}) {
  const nameMap = {
    google: "Google User",
    facebook: "Facebook User",
    github: "GitHub User",
  };
  const user = {
    id: `${provider}:${Date.now()}`,
    name: nameMap[provider] || "User",
    email: email || `${provider}_user@example.com`,
    provider,
  };
  writeJson("currentUser", user);
  window.dispatchEvent(new Event("auth:changed"));
  return { ok: true };
}

