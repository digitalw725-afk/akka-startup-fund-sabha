import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import {
  clearSession,
  findUserByEmail,
  findUserById,
  getSession,
  getSubmissions,
  getUsers,
  saveSubmissions,
  saveUsers,
  setSession,
} from "../lib/storage"
import { buildRecommendations, REVIEW_MS_COMPLETE, REVIEW_MS_UNDER } from "../utils/matchRecommendations"

const AuthContext = createContext(null)

function uid() {
  return `u_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

function submissionId() {
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [submissions, setSubmissions] = useState([])
  const [ready, setReady] = useState(false)

  const refreshSubmissions = useCallback(() => {
    setSubmissions(getSubmissions())
  }, [])

  useEffect(() => {
    const session = getSession()
    if (session?.userId) {
      const u = findUserById(session.userId)
      if (u) setUser({ id: u.id, name: u.name, email: u.email })
    }
    setSubmissions(getSubmissions())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!user) return

    const tick = () => {
      const all = getSubmissions()
      let changed = false
      const now = Date.now()

      const updated = all.map((sub) => {
        if (sub.userId !== user.id) return sub
        if (sub.status === "reviewed") return sub

        const elapsed = now - sub.submittedAt

        if (sub.status === "pending_review" && elapsed >= REVIEW_MS_UNDER) {
          changed = true
          return { ...sub, status: "under_review" }
        }

        if (
          (sub.status === "under_review" || sub.status === "pending_review") &&
          elapsed >= REVIEW_MS_COMPLETE
        ) {
          changed = true
          const recommendations = buildRecommendations({
            category: sub.category,
            stage: sub.stage,
          })
          return {
            ...sub,
            status: "reviewed",
            recommendations,
            reviewNote:
              "Akka Startup Fund Sabha has reviewed your submission. Below are matched grants, pre-seed programs, and investors for your next steps.",
          }
        }

        return sub
      })

      if (changed) {
        saveSubmissions(updated)
        setSubmissions(updated)
      }
    }

    tick()
    const id = setInterval(tick, 800)
    return () => clearInterval(id)
  }, [user, submissions.length])

  const register = useCallback(({ name, email, password }) => {
    const normalized = email.trim().toLowerCase()
    if (!name.trim() || !normalized || password.length < 6) {
      return { ok: false, error: "Name, valid email, and password (6+ chars) are required." }
    }
    if (findUserByEmail(normalized)) {
      return { ok: false, error: "An account with this email already exists. Please log in." }
    }
    const newUser = {
      id: uid(),
      name: name.trim(),
      email: normalized,
      password,
      createdAt: Date.now(),
    }
    const users = getUsers()
    users.push(newUser)
    saveUsers(users)
    setSession(newUser.id)
    setUser({ id: newUser.id, name: newUser.name, email: newUser.email })
    return { ok: true }
  }, [])

  const login = useCallback(({ email, password }) => {
    const normalized = email.trim().toLowerCase()
    const found = findUserByEmail(normalized)
    if (!found || found.password !== password) {
      return { ok: false, error: "Invalid email or password." }
    }
    setSession(found.id)
    setUser({ id: found.id, name: found.name, email: found.email })
    refreshSubmissions()
    return { ok: true }
  }, [refreshSubmissions])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])

  const submitStartup = useCallback(
    (payload) => {
      if (!user) return { ok: false, error: "Please log in to submit your startup." }

      const sub = {
        id: submissionId(),
        userId: user.id,
        startupName: payload.startupName.trim(),
        founderName: payload.founderName.trim(),
        email: payload.email.trim().toLowerCase(),
        category: payload.category,
        stage: payload.stage,
        description: payload.description.trim(),
        status: "pending_review",
        submittedAt: Date.now(),
        recommendations: null,
        reviewNote: null,
      }

      const all = getSubmissions()
      all.unshift(sub)
      saveSubmissions(all)
      setSubmissions(all)
      return { ok: true, submissionId: sub.id }
    },
    [user]
  )

  const mySubmissions = useMemo(() => {
    if (!user) return []
    return submissions
      .filter((s) => s.userId === user.id)
      .sort((a, b) => b.submittedAt - a.submittedAt)
  }, [submissions, user])

  const value = useMemo(
    () => ({
      user,
      ready,
      login,
      register,
      logout,
      submitStartup,
      mySubmissions,
      refreshSubmissions,
    }),
    [user, ready, login, register, logout, submitStartup, mySubmissions, refreshSubmissions]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
