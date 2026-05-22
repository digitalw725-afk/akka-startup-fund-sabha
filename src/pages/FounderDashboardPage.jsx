import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { themeStyles } from "../data/grantsCatalog"

const statusConfig = {
  pending_review: {
    label: "Submitted",
    detail: "Your startup is in the queue. Akka Startup will begin review shortly.",
    color: "text-yellow-300 bg-yellow-500/15 border-yellow-500/30",
    step: 1,
  },
  under_review: {
    label: "Under review",
    detail: "Our team is evaluating fit for grants, pre-seed programs, and investors.",
    color: "text-blue-300 bg-blue-500/15 border-blue-500/30",
    step: 2,
  },
  reviewed: {
    label: "Review complete",
    detail: "Your personalized funding matches are ready below.",
    color: "text-green-300 bg-green-500/15 border-green-500/30",
    step: 3,
  },
}

const flowSteps = [
  { n: 1, title: "Share startup", desc: "Submit name, category, stage, and pitch." },
  { n: 2, title: "Akka review", desc: "We assess grant and investor fit (about 7 seconds in demo)." },
  { n: 3, title: "Get matches", desc: "Grants, pre-seed, and investor recommendations." },
]

const FounderDashboardPage = () => {
  const { user, mySubmissions } = useAuth()
  const latest = mySubmissions[0]

  return (
    <div className="pb-20">
      <section className="px-4 sm:px-8 pt-12 pb-8">
        <div className="max-w-6xl mx-auto">
          <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full">
            Founder dashboard
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
            Welcome, {user?.name}
          </h1>
          <p className="mt-3 text-gray-400 max-w-2xl">
            Track your startup submission, Akka Startup review status, and matched grants, pre-seed
            funding, and investors.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/#submit-idea"
              className="bg-purple-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
            >
              Submit another idea
            </a>
            <Link
              to="/grants"
              className="border border-white/25 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Browse all grants
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-10">
        <div className="max-w-6xl mx-auto rounded-3xl border border-white/15 bg-black/40 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white">Your journey on Akka Startup</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {flowSteps.map((s) => {
              const active = latest ? (statusConfig[latest.status]?.step ?? 0) >= s.n : s.n === 1
              return (
                <div
                  key={s.n}
                  className={`rounded-2xl border p-5 ${
                    active ? "border-purple-500/40 bg-purple-500/10" : "border-white/10 bg-black/20"
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      active ? "bg-purple-600 text-white" : "bg-white/10 text-gray-500"
                    }`}
                  >
                    {s.n}
                  </span>
                  <h3 className="mt-3 font-semibold text-white">{s.title}</h3>
                  <p className="mt-1 text-sm text-gray-400">{s.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {!latest ? (
        <section className="px-4 sm:px-8">
          <div className="max-w-6xl mx-auto rounded-2xl border border-dashed border-white/20 p-12 text-center">
            <p className="text-white font-medium">No startup submitted yet</p>
            <p className="mt-2 text-sm text-gray-400">
              Share your idea on the homepage to start the Akka review flow.
            </p>
            <a
              href="/#submit-idea"
              className="inline-block mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Submit startup idea
            </a>
          </div>
        </section>
      ) : (
        <>
          <section className="px-4 sm:px-8 pb-8">
            <div className="max-w-6xl mx-auto rounded-3xl border border-white/15 bg-black/35 p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">{latest.startupName}</h2>
                  <p className="mt-1 text-sm text-gray-400">
                    {latest.founderName} · {latest.category} · {latest.stage}
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusConfig[latest.status].color}`}
                >
                  {statusConfig[latest.status].label}
                </span>
              </div>
              <p className="mt-4 text-gray-300 text-sm leading-relaxed">
                {statusConfig[latest.status].detail}
              </p>
              {latest.reviewNote && (
                <p className="mt-3 text-sm text-purple-200 bg-purple-500/10 border border-purple-500/25 rounded-lg px-4 py-3">
                  {latest.reviewNote}
                </p>
              )}
              <p className="mt-4 text-sm text-gray-500 line-clamp-3">{latest.description}</p>
              {(latest.status === "pending_review" || latest.status === "under_review") && (
                <p className="mt-4 text-xs text-gray-500 animate-pulse">
                  Review in progress — this page updates automatically…
                </p>
              )}
            </div>
          </section>

          {latest.status === "reviewed" && latest.recommendations && (
            <>
              <section className="px-4 sm:px-8 pb-10">
                <div className="max-w-6xl mx-auto">
                  <h2 className="text-xl font-bold text-white">Akka review summary</h2>
                  <p className="mt-2 text-gray-400 text-sm max-w-3xl">
                    {latest.recommendations.summary}
                  </p>
                </div>
              </section>

              <section className="px-4 sm:px-8 pb-10">
                <div className="max-w-6xl mx-auto">
                  <h2 className="text-xl font-bold text-white mb-4">Matched grants</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {latest.recommendations.grants.map((g) => {
                      const ts = themeStyles[g.theme]
                      return (
                        <article
                          key={g.id}
                          className="rounded-2xl border border-white/15 bg-black/40 p-5"
                        >
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded ${ts.badge}`}>
                            {g.badge}
                          </span>
                          <h3 className="mt-2 font-bold text-white">{g.title}</h3>
                          <p className="mt-2 text-sm text-gray-400 line-clamp-2">{g.description}</p>
                          <p className="mt-2 text-sm text-purple-300">{g.amount}</p>
                          <Link
                            to="/grants"
                            className={`inline-block mt-4 text-sm font-medium px-4 py-2 rounded-lg ${ts.button}`}
                          >
                            View on grants page
                          </Link>
                        </article>
                      )
                    })}
                  </div>
                </div>
              </section>

              <section className="px-4 sm:px-8 pb-10">
                <div className="max-w-6xl mx-auto">
                  <h2 className="text-xl font-bold text-white mb-4">Pre-seed funding for you</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {latest.recommendations.preSeed.map((p) => (
                      <article
                        key={p.id}
                        className={`rounded-2xl border p-5 ${
                          p.theme === "purple"
                            ? "border-purple-500/30 bg-purple-500/10"
                            : "border-orange-500/30 bg-orange-500/10"
                        }`}
                      >
                        <h3 className="font-bold text-white">{p.title}</h3>
                        <p className="mt-2 text-sm text-gray-400">{p.description}</p>
                        <p className="mt-2 text-sm text-white font-medium">{p.amount}</p>
                        <p className="text-xs text-gray-500 mt-1">{p.stage}</p>
                      </article>
                    ))}
                  </div>
                  <Link
                    to="/investors"
                    className="inline-block mt-4 text-sm text-purple-400 hover:text-purple-300"
                  >
                    See pre-seed investors on Investors page →
                  </Link>
                </div>
              </section>

              <section className="px-4 sm:px-8 pb-10">
                <div className="max-w-6xl mx-auto">
                  <h2 className="text-xl font-bold text-white mb-4">Matched investors</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {latest.recommendations.investors.map((inv) => (
                      <article
                        key={inv.id}
                        className={`rounded-2xl border p-5 ${
                          inv.theme === "purple"
                            ? "border-purple-500/30 bg-black/40"
                            : "border-orange-500/30 bg-black/40"
                        }`}
                      >
                        <span className="text-xs text-gray-500">{inv.tag}</span>
                        <h3 className="mt-1 font-bold text-white">{inv.name}</h3>
                        <p className="mt-2 text-sm text-gray-400">{inv.focus}</p>
                        <p className="mt-2 text-sm text-purple-300">Cheque: {inv.cheque}</p>
                        <p className="text-xs text-gray-500">{inv.stage}</p>
                      </article>
                    ))}
                  </div>
                  <Link
                    to="/investors"
                    className="inline-block mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors"
                  >
                    Explore all investors
                  </Link>
                </div>
              </section>
            </>
          )}
        </>
      )}

      {mySubmissions.length > 1 && (
        <section className="px-4 sm:px-8 pb-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-lg font-bold text-white mb-4">Previous submissions</h2>
            <ul className="space-y-2 text-sm text-gray-400">
              {mySubmissions.slice(1).map((s) => (
                <li key={s.id} className="flex justify-between border-b border-white/10 py-2">
                  <span className="text-white">{s.startupName}</span>
                  <span>{statusConfig[s.status].label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  )
}

export default FounderDashboardPage
