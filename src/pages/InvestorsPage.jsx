import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import InvestorContactModal from "../components/InvestorContactModal"
import {
  allInvestors,
  investorFilters,
  investorThemeStyles,
} from "../data/investorsCatalog"

const categoryLabels = {
  angel: "Angel",
  vc: "VC",
  syndicate: "Syndicate",
  corporate: "Corporate",
  accelerator: "Accelerator",
}

const founderChecklist = [
  "One-page memo: problem, why now, wedge, and what you need in 12 months.",
  "Deck (10–12 slides): traction, market, team, ask, and use of funds.",
  "Data room lite: cap table, MIS, product screenshots, and customer references.",
  "Warm path: submit via Akka Startup so we can align you with the right partner type.",
]

const InvestorsPage = () => {
  const [activeFilter, setActiveFilter] = useState("all")
  const [contactInvestor, setContactInvestor] = useState(null)

  const filtered = useMemo(() => {
    if (activeFilter === "all") return allInvestors
    return allInvestors.filter((inv) => inv.categories.includes(activeFilter))
  }, [activeFilter])

  return (
    <div className="pb-20">
      <section className="px-4 sm:px-8 pt-12 pb-10">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block text-sm font-semibold text-orange-300 bg-orange-500/20 border border-orange-400/30 px-3 py-1 rounded-full">
            Investors &amp; funds
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Meet the investors behind Akka Startup
          </h1>
          <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Discover angel groups, pre-seed and seed VCs, syndicates, corporate venture arms,
            and accelerator-linked funds we work with. Filter by partner type, then prepare
            your story — we help route the right introductions after you submit your startup.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/#submit-idea"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Submit for investor match
            </a>
            <Link
              to="/grants"
              className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Pair with grants
            </Link>
            <Link
              to="/contact"
              className="border border-orange-400/40 text-orange-200 px-6 py-3 rounded-lg font-medium hover:bg-orange-500/10 transition-colors"
            >
              Book intro request
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-10">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-4 text-center">
          <div className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm px-4 py-6">
            <p className="text-3xl font-bold text-white">{allInvestors.length}</p>
            <p className="mt-1 text-sm text-gray-400">Partner profiles on platform</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm px-4 py-6">
            <p className="text-3xl font-bold text-purple-400">6</p>
            <p className="mt-1 text-sm text-gray-400">Partner categories to filter</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm px-4 py-6">
            <p className="text-3xl font-bold text-orange-400">Pre-seed → Seed</p>
            <p className="mt-1 text-sm text-gray-400">Typical cheque ranges listed</p>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-16">
        <div className="max-w-6xl mx-auto rounded-3xl border border-white/20 bg-black/40 backdrop-blur-md p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white">Filter by partner type</h2>
          <p className="mt-2 text-sm text-gray-400 max-w-2xl">
            Many groups write more than one kind of round (for example, accelerator + angel).
            Use filters to narrow; select <strong className="text-gray-300">All</strong> for the full directory.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            {investorFilters.map(({ id, label }) => {
              const isActive = activeFilter === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveFilter(id)}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-orange-500 text-white"
                      : "bg-white/10 text-gray-200 border border-white/20 hover:bg-white/20"
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-gray-400 text-sm">
          Showing <span className="text-white font-medium">{filtered.length}</span>{" "}
          {activeFilter === "all"
            ? "profiles"
            : `in “${investorFilters.find((f) => f.id === activeFilter)?.label}”`}
        </p>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(
            ({
              id,
              name,
              tag,
              focus,
              cheque,
              stage,
              region,
              theme,
              categories,
            }) => {
              const ts = investorThemeStyles[theme]
              return (
                <article
                  key={id}
                  className={`bg-white rounded-2xl p-6 shadow-lg flex flex-col border-t-4 ${theme === "purple" ? "border-t-purple-600" : "border-t-orange-500"} hover:shadow-xl transition-shadow`}
                >
                  <span
                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-full w-fit ${ts.tag}`}
                  >
                    {tag}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-gray-900 leading-snug">{name}</h3>
                  <p className="mt-3 text-gray-600 text-sm leading-relaxed flex-1">
                    <span className="font-medium text-gray-800">Focus:</span> {focus}
                  </p>
                  <p className="mt-3 text-sm font-bold text-gray-900">{cheque}</p>
                  <p className="mt-2 text-xs text-gray-500">
                    <span className="font-medium text-gray-700">Stage:</span> {stage}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    <span className="font-medium text-gray-700">Region:</span> {region}
                  </p>
                  <p className="mt-3 text-xs text-gray-400">
                    <span className="font-medium text-gray-600">Types:</span>{" "}
                    {categories.map((c) => categoryLabels[c] ?? c).join(" · ")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactInvestor({ id, name, tag, cheque, theme })}
                    className={`akka-btn mt-5 w-full text-center text-sm font-medium px-4 py-2.5 rounded-lg ${ts.btn}`}
                  >
                    Contact for invest
                  </button>
                </article>
              )
            })}
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-3xl border border-white/15 bg-black/40 backdrop-blur-md p-8">
            <h2 className="text-2xl font-bold text-white">Before you ping investors</h2>
            <p className="mt-4 text-gray-300 text-sm leading-relaxed">
              Akka Startup mirrors the same flow as our homepage pre-seed section: discovery,
              deck submission, matching, then funding. Having these ready speeds up every
              warm introduction we make.
            </p>
            <ul className="mt-6 space-y-3">
              {founderChecklist.map((item) => (
                <li key={item} className="flex gap-3 text-gray-300 text-sm">
                  <span className="text-purple-400 shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-orange-500/30 bg-orange-500/5 p-8">
            <h2 className="text-2xl font-bold text-white">How intros work on Akka</h2>
            <ol className="mt-6 space-y-4 text-gray-300 text-sm list-decimal list-inside marker:text-orange-400">
              <li>Submit your startup idea from the home page with traction and ask.</li>
              <li>Our team maps you to grant + investor paths (no spam blasts).</li>
              <li>Selected partners receive a short brief — you get a scheduled intro or pass with feedback.</li>
            </ol>
            <Link
              to="/startup-ideas"
              className="inline-block mt-8 text-orange-300 font-medium hover:text-orange-200 transition-colors text-sm"
            >
              Read how ideas connect to funding →
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-600/85 to-orange-500/85 p-[1px]">
          <div className="rounded-3xl bg-black/85 px-8 py-10 sm:py-12 text-center">
            <p className="text-white font-semibold text-xl">Ready for investor conversations?</p>
            <p className="mt-3 text-gray-400 max-w-lg mx-auto text-sm">
              Submit your deck narrative through Akka Startup — we coordinate with the partner list above and your grant strategy in one place.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/#submit-idea"
                className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Submit startup
              </a>
              <Link
                to="/about"
                className="border border-white/35 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
              >
                Incubators &amp; programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <InvestorContactModal
        investor={contactInvestor}
        open={Boolean(contactInvestor)}
        onClose={() => setContactInvestor(null)}
      />
    </div>
  )
}

export default InvestorsPage
