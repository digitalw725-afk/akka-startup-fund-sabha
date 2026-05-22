const COMMUNITY_REQUESTS_KEY = "akka_community_requests"

function read() {
  try {
    const raw = localStorage.getItem(COMMUNITY_REQUESTS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function write(requests) {
  localStorage.setItem(COMMUNITY_REQUESTS_KEY, JSON.stringify(requests))
}

export function saveCommunityJoinRequest(payload) {
  const request = {
    id: `cjr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    status: "pending",
    submittedAt: Date.now(),
    ...payload,
  }
  const all = read()
  all.unshift(request)
  write(all)
  return request
}

export function getCommunityJoinRequests() {
  return read()
}
