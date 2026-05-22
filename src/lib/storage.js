const USERS_KEY = "akka_users"
const SESSION_KEY = "akka_session"
const SUBMISSIONS_KEY = "akka_submissions"

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getUsers() {
  return read(USERS_KEY, [])
}

export function saveUsers(users) {
  write(USERS_KEY, users)
}

export function getSession() {
  return read(SESSION_KEY, null)
}

export function setSession(userId) {
  write(SESSION_KEY, { userId, at: Date.now() })
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

export function getSubmissions() {
  return read(SUBMISSIONS_KEY, [])
}

export function saveSubmissions(submissions) {
  write(SUBMISSIONS_KEY, submissions)
}

export function findUserByEmail(email) {
  const normalized = email.trim().toLowerCase()
  return getUsers().find((u) => u.email === normalized)
}

export function findUserById(id) {
  return getUsers().find((u) => u.id === id)
}
