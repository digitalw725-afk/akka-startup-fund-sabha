const GRANT_APPLICATIONS_KEY = "akka_grant_applications"

function read() {
  try {
    const raw = localStorage.getItem(GRANT_APPLICATIONS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function write(list) {
  localStorage.setItem(GRANT_APPLICATIONS_KEY, JSON.stringify(list))
}

export function saveGrantApplication(payload) {
  const application = {
    id: `gra_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    status: "submitted",
    submittedAt: Date.now(),
    ...payload,
  }
  const all = read()
  all.unshift(application)
  write(all)
  return application
}

export function getGrantApplications() {
  return read()
}
