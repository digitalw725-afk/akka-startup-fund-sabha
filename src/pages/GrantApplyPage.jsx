import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { getGrantById, themeStyles } from "../data/grantsCatalog"
import { saveGrantApplication } from "../lib/grantApplications"
import { useAuth } from "../context/AuthContext"

const inputClass =
  "w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"

const GrantApplyPage = () => {
  const { grantId } = useParams()
  const grant = grantId ? getGrantById(grantId) : undefined
  const { user } = useAuth()

  const [studentName, setStudentName] = useState("")
  const [email, setEmail] = useState("")
  const [college, setCollege] = useState("")
  const [startupName, setStartupName] = useState("")
  const [stage, setStage] = useState("idea")
  const [pitch, setPitch] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (user) {
      setStudentName((prev) => prev || user.name)
      setEmail((prev) => prev || user.email)
    }
  }, [user])

  if (!grant) {
    return (
      <div className="px-4 sm:px-8 py-20 text-center text-white max-w-lg mx-auto">
        <h1 className="text-2xl font-bold">Grant not found</h1>
        <Link to="/grants" className="akka-btn inline-block mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg">
          Back to all grants
        </Link>
      </div>
    )
  }

  const ts = themeStyles[grant.theme]

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")
    if (!studentName.trim() || !email.trim() || !college.trim() || !pitch.trim()) {
      setError("Please complete all required fields.")
      return
    }
    saveGrantApplication({
      grantId: grant.id,
      grantTitle: grant.title,
      studentName: studentName.trim(),
      email: email.trim().toLowerCase(),
      college: college.trim(),
      startupName: startupName.trim(),
      stage,
      pitch: pitch.trim(),
      userId: user?.id ?? null,
    })
    setSent(true)
  }

  return (
    <div className="pb-20">
      <section className="px-4 sm:px-8 pt-12 pb-8">
        <div className="max-w-3xl mx-auto">
          <Link to="/grants" className="text-sm text-purple-400 hover:text-purple-300 font-medium">
            ← All grants
          </Link>

          <div className="mt-6 rounded-2xl border border-white/15 bg-black/40 p-6 sm:p-8">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${ts.badge}`}>
              {grant.badge}
            </span>
            <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-white">{grant.title}</h1>
            <p className="mt-3 text-gray-300 text-sm leading-relaxed">{grant.description}</p>
            <dl className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <dt className="text-gray-500">Funding</dt>
                <dd className="text-white font-medium">{grant.amount}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Eligibility</dt>
                <dd className="text-gray-200">{grant.eligibility}</dd>
              </div>
            </dl>
          </div>

          {sent ? (
            <div className="mt-8 rounded-2xl border border-green-500/30 bg-green-500/10 p-8 text-center">
              <h2 className="text-xl font-bold text-green-200">Application submitted</h2>
              <p className="mt-3 text-sm text-gray-400">
                Your application for <strong className="text-white">{grant.title}</strong> was
                sent to Akka Startup admin. We will email you at {email} about next steps.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  to="/grants"
                  className="akka-btn bg-purple-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700"
                >
                  Browse more grants
                </Link>
                <Link
                  to="/dashboard"
                  className="akka-btn-outline border border-white/30 text-white px-6 py-2.5 rounded-lg text-sm hover:bg-white/10"
                >
                  Founder dashboard
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-white/15 bg-white p-6 sm:p-8 text-gray-900">
              <h2 className="text-xl font-bold">Apply for this grant</h2>
              <p className="mt-2 text-sm text-gray-600">
                For students and founders. Akka Startup will review your application and match you
                with this program.
              </p>

              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ga-name" className="block text-sm font-medium mb-1.5">
                      Full name *
                    </label>
                    <input
                      id="ga-name"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ga-email" className="block text-sm font-medium mb-1.5">
                      Email *
                    </label>
                    <input
                      id="ga-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="ga-college" className="block text-sm font-medium mb-1.5">
                    College / institution *
                  </label>
                  <input
                    id="ga-college"
                    required
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="Your university or college"
                    className={inputClass}
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ga-startup" className="block text-sm font-medium mb-1.5">
                      Startup / project name
                    </label>
                    <input
                      id="ga-startup"
                      value={startupName}
                      onChange={(e) => setStartupName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="ga-stage" className="block text-sm font-medium mb-1.5">
                      Stage
                    </label>
                    <select
                      id="ga-stage"
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                      className={inputClass}
                    >
                      <option value="idea" className="bg-zinc-900">
                        Idea
                      </option>
                      <option value="mvp" className="bg-zinc-900">
                        MVP
                      </option>
                      <option value="revenue" className="bg-zinc-900">
                        Early revenue
                      </option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="ga-pitch" className="block text-sm font-medium mb-1.5">
                    Why should you receive this grant? *
                  </label>
                  <textarea
                    id="ga-pitch"
                    rows={5}
                    required
                    value={pitch}
                    onChange={(e) => setPitch(e.target.value)}
                    placeholder="Problem, solution, traction, and how grant funds will be used..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className={`akka-btn w-full py-3 rounded-lg text-sm font-medium ${ts.button}`}
                >
                  Submit application
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default GrantApplyPage
