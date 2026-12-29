const KEY = "kestrel_user";

export function getStoredUser() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function saveUser(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function removeUser() {
  localStorage.removeItem(KEY);
}
