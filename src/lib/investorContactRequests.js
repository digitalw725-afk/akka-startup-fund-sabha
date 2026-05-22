const INVESTOR_CONTACT_KEY = "akka_investor_contact_requests"

function read() {
  try {
    const raw = localStorage.getItem(INVESTOR_CONTACT_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function write(list) {
  localStorage.setItem(INVESTOR_CONTACT_KEY, JSON.stringify(list))
}

export function saveInvestorContactRequest(payload) {
  const request = {
    id: `icr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    status: "pending",
    submittedAt: Date.now(),
    ...payload,
  }
  const all = read()
  all.unshift(request)
  write(all)
  return request
}
