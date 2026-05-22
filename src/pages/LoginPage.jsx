import { useEffect, useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import AuthFormLayout from "../components/AuthFormLayout"
import { inputClass } from "../lib/formInputClass"
import { useAuth } from "../hooks/useAuth"

const LoginPage = () => {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || "/dashboard"

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) navigate(from, { replace: true })
  }, [user, navigate, from])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    const result = login({ email, password })
    setLoading(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate(from, { replace: true })
  }

  return (
    <AuthFormLayout
      title="Log in"
      subtitle="Access your founder dashboard, track Akka reviews, and see matched funding."
      footer={
        <>
          New here?{" "}
          <Link to="/register" className="text-purple-400 hover:text-purple-300 font-medium">
            Create an account
          </Link>
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        {error && (
          <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3">
            {error}
          </p>
        )}
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-gray-200 mb-1.5">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="login-password" className="block text-sm font-medium text-gray-200 mb-1.5">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Log in"}
        </button>
      </form>
      <p className="mt-6 text-xs text-gray-500 text-center">
        Demo accounts are stored locally in your browser for this prototype.
      </p>
    </AuthFormLayout>
  )
}

export default LoginPage
