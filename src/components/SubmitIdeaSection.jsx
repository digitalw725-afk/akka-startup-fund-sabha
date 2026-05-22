import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const inputClass =
  "w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"

const SubmitIdeaSection = () => {
  const { user, submitStartup } = useAuth()
  const navigate = useNavigate()

  const [startupName, setStartupName] = useState("")
  const [founderName, setFounderName] = useState(user?.name ?? "")
  const [email, setEmail] = useState(user?.email ?? "")
  const [category, setCategory] = useState("")
  const [stage, setStage] = useState("idea")
  const [description, setDescription] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      setFounderName((prev) => prev || user.name)
      setEmail((prev) => prev || user.email)
    }
  }, [user])

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")
    setSuccess(false)

    if (!user) {
      navigate("/login", { state: { from: "/#submit-idea" } })
      return
    }

    if (!startupName.trim() || !founderName.trim() || !email.trim() || !category || !description.trim()) {
      setError("Please fill in all fields.")
      return
    }

    setLoading(true)
    const result = submitStartup({
      startupName,
      founderName,
      email,
      category,
      stage,
      description,
    })
    setLoading(false)

    if (!result.ok) {
      setError(result.error)
      return
    }

    setSuccess(true)
    setStartupName("")
    setDescription("")
    navigate("/dashboard")
  }

  return (
    <section id="submit-idea" className="px-4 sm:px-8 pb-20 scroll-mt-8">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-500/30 via-white/10 to-orange-500/30 p-1 shadow-lg backdrop-blur-sm border border-white/10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 bg-black/40 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/10">
          <div className="text-white flex flex-col justify-center">
            <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full w-fit mb-4 backdrop-blur-sm">
              Submit Your Idea
            </span>
            <h2 className="akka-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
              Share Your Startup Idea With Us
            </h2>
            <p className="mt-5 text-gray-300 text-lg leading-relaxed">
              Register, submit your startup, and let Akka Startup review it. You will receive
              matched grants, pre-seed programs, and investors on your dashboard.
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-purple-500/25 text-purple-300 border border-purple-400/30 flex items-center justify-center shrink-0 text-sm font-bold backdrop-blur-sm">
                  1
                </span>
                <div>
                  <p className="font-semibold text-white">Register &amp; log in</p>
                  <p className="text-gray-400 text-sm mt-0.5">
                    Create a free founder account to submit and track reviews.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-orange-500/25 text-orange-300 border border-orange-400/30 flex items-center justify-center shrink-0 text-sm font-bold backdrop-blur-sm">
                  2
                </span>
                <div>
                  <p className="font-semibold text-white">Akka reviews your idea</p>
                  <p className="text-gray-400 text-sm mt-0.5">
                    Our team assesses fit for grants and funding paths.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-purple-500/25 text-purple-300 border border-purple-400/30 flex items-center justify-center shrink-0 text-sm font-bold backdrop-blur-sm">
                  3
                </span>
                <div>
                  <p className="font-semibold text-white">Get your matches</p>
                  <p className="text-gray-400 text-sm mt-0.5">
                    Grants, pre-seed funding, and investor intros on your dashboard.
                  </p>
                </div>
              </li>
            </ul>
            {user ? (
              <Link
                to="/dashboard"
                className="mt-8 inline-flex text-sm font-medium text-purple-400 hover:text-purple-300"
              >
                Go to founder dashboard →
              </Link>
            ) : (
              <p className="mt-8 text-sm text-gray-400">
                <Link to="/register" className="text-purple-400 hover:text-purple-300 font-medium">
                  Register
                </Link>{" "}
                or{" "}
                <Link to="/login" className="text-purple-400 hover:text-purple-300 font-medium">
                  log in
                </Link>{" "}
                before submitting.
              </p>
            )}
          </div>

          <div className="bg-black/30 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/15">
            <h3 className="akka-heading text-xl font-bold text-white">Startup Idea Form</h3>
            <p className="text-gray-400 text-sm mt-1 mb-6">
              {user
                ? "Signed in — submit to start the Akka review flow."
                : "Log in required to submit and receive funding matches."}
            </p>

            {!user && (
              <div className="mb-6 rounded-lg border border-purple-500/30 bg-purple-500/10 px-4 py-3 text-sm text-purple-200">
                Please{" "}
                <Link to="/login" className="font-semibold underline hover:text-white">
                  log in
                </Link>{" "}
                or{" "}
                <Link to="/register" className="font-semibold underline hover:text-white">
                  register
                </Link>{" "}
                to submit your startup.
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              {error && (
                <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}
              {success && (
                <p className="text-sm text-green-300 bg-green-500/10 border border-green-500/30 rounded-lg px-3 py-2">
                  Submitted! Redirecting to your dashboard…
                </p>
              )}

              <div>
                <label htmlFor="idea-startupName" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Startup Name
                </label>
                <input
                  id="idea-startupName"
                  type="text"
                  required
                  value={startupName}
                  onChange={(e) => setStartupName(e.target.value)}
                  placeholder="Enter your startup name"
                  className={inputClass}
                  disabled={!user}
                />
              </div>

              <div>
                <label htmlFor="idea-founderName" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Founder Name
                </label>
                <input
                  id="idea-founderName"
                  type="text"
                  required
                  value={founderName}
                  onChange={(e) => setFounderName(e.target.value)}
                  placeholder="Your full name"
                  className={inputClass}
                  disabled={!user}
                />
              </div>

              <div>
                <label htmlFor="idea-email" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Email
                </label>
                <input
                  id="idea-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputClass}
                  disabled={!user}
                />
              </div>

              <div>
                <label htmlFor="idea-category" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Industry / Category
                </label>
                <select
                  id="idea-category"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputClass}
                  disabled={!user}
                >
                  <option value="" className="bg-zinc-900 text-white">
                    Select a category
                  </option>
                  <option value="fintech" className="bg-zinc-900 text-white">
                    Fintech
                  </option>
                  <option value="healthtech" className="bg-zinc-900 text-white">
                    Healthtech
                  </option>
                  <option value="edtech" className="bg-zinc-900 text-white">
                    Edtech
                  </option>
                  <option value="saas" className="bg-zinc-900 text-white">
                    SaaS
                  </option>
                  <option value="other" className="bg-zinc-900 text-white">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="idea-stage" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Stage
                </label>
                <select
                  id="idea-stage"
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className={inputClass}
                  disabled={!user}
                >
                  <option value="idea" className="bg-zinc-900 text-white">
                    Idea / concept
                  </option>
                  <option value="mvp" className="bg-zinc-900 text-white">
                    MVP built
                  </option>
                  <option value="revenue" className="bg-zinc-900 text-white">
                    Early revenue
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="idea-description" className="block text-sm font-medium text-gray-200 mb-1.5">
                  Startup Idea Description
                </label>
                <textarea
                  id="idea-description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your idea, problem you solve, and funding needs..."
                  className={`${inputClass} resize-none`}
                  disabled={!user}
                />
              </div>

              <button
                type="submit"
                disabled={!user || loading}
                className="akka-btn w-full bg-purple-600/90 backdrop-blur-sm text-white py-3 rounded-lg font-medium hover:bg-purple-700 border border-purple-400/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Submitting…" : user ? "Submit Startup Idea" : "Log in to submit"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SubmitIdeaSection
