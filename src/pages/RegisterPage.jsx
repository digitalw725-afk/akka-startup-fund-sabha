import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import AuthFormLayout from "../components/AuthFormLayout"
import { inputClass } from "../lib/formInputClass"
import { useAuth } from "../hooks/useAuth"

const RegisterPage = () => {
  const { register, user } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) navigate("/dashboard", { replace: true })
  }, [user, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")
    if (password !== confirm) {
      setError("Passwords do not match.")
      return
    }
    setLoading(true)
    const result = register({ name, email, password })
    setLoading(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate("/dashboard", { replace: true })
  }

  return (
    <AuthFormLayout
      title="Create account"
      subtitle="Register to submit your startup, get reviewed by Akka Startup, and receive grant & investor matches."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-medium">
            Log in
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
          <label htmlFor="reg-name" className="block text-sm font-medium text-gray-200 mb-1.5">
            Full name
          </label>
          <input
            id="reg-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="reg-email" className="block text-sm font-medium text-gray-200 mb-1.5">
            Email
          </label>
          <input
            id="reg-email"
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
          <label htmlFor="reg-password" className="block text-sm font-medium text-gray-200 mb-1.5">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="reg-confirm" className="block text-sm font-medium text-gray-200 mb-1.5">
            Confirm password
          </label>
          <input
            id="reg-confirm"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Repeat password"
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Register"}
        </button>
      </form>
    </AuthFormLayout>
  )
}

export default RegisterPage
