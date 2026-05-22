import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { allGrants, grantFilters, themeStyles } from "../data/grantsCatalog"

const pageFilters = [{ id: "all", label: "All grants" }, ...grantFilters]

const categoryLabels = {
  government: "Government",
  women: "Women founder",
  students: "Students",
  ai: "AI",
  rural: "Rural",
  akka: "Akka Startup",
}

const GrantsPage = () => {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredGrants = useMemo(() => {
    if (activeFilter === "all") return allGrants
    return allGrants.filter((g) => g.categories.includes(activeFilter))
  }, [activeFilter])

  return (
    <div className="pb-20">
      <section className="px-4 sm:px-8 pt-12 pb-10">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full">
            Akka Startup Fund Sabha
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            All grants we surface for your startup
          </h1>
          <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Browse every government scheme, partner program, and Akka-curated grant listed on our
            platform. Filter by founder profile or sector, then apply or join waitlists — we help
            you match the right capital to your stage.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#submit-idea"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Submit startup idea
            </a>
            <Link
              to="/contact"
              className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Ask about eligibility
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-4 text-center">
          <div className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm px-4 py-6">
            <p className="text-3xl font-bold text-white">{allGrants.length}</p>
            <p className="mt-1 text-sm text-gray-400">Grant &amp; financing programs</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm px-4 py-6">
            <p className="text-3xl font-bold text-purple-400">6</p>
            <p className="mt-1 text-sm text-gray-400">Ways to filter (plus view all)</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm px-4 py-6">
            <p className="text-3xl font-bold text-orange-400">3</p>
            <p className="mt-1 text-sm text-gray-400">Akka Startup exclusive offers</p>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 pb-16">
        <div className="max-w-6xl mx-auto rounded-3xl border border-white/20 bg-black/40 backdrop-blur-md p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white text-center sm:text-left">
            Filter programs
          </h2>
          <p className="mt-2 text-sm text-gray-400 text-center sm:text-left max-w-2xl">
            Grants can sit in more than one category (for example, rural + government). Use filters
            to narrow the list; choose &quot;All grants&quot; to see the full catalog.
          </p>
          <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-3">
            {pageFilters.map(({ id, label }) => {
              const isActive = activeFilter === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveFilter(id)}
                  className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-purple-600 text-white"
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
          Showing <span className="text-white font-medium">{filteredGrants.length}</span>{" "}
          {activeFilter === "all" ? "programs" : `match for “${pageFilters.find((f) => f.id === activeFilter)?.label}”`}
        </p>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGrants.map(
            ({
              id,
              categories,
              badge,
              title,
              description,
              amount,
              eligibility,
              theme,
            }) => (
              <article
                key={id}
                className="bg-white rounded-2xl p-6 shadow-lg flex flex-col hover:shadow-xl transition-shadow"
              >
                <span
                  className={`inline-block text-xs font-semibold px-3 py-1 rounded-full w-fit ${themeStyles[theme].badge}`}
                >
                  {badge}
                </span>

                <h3 className="mt-4 text-lg font-bold text-gray-900 leading-snug">{title}</h3>

                <p className="mt-3 text-gray-600 text-sm leading-relaxed flex-1">{description}</p>

                <p className="mt-5 text-base font-bold text-gray-900">{amount}</p>

                <p className="mt-2 text-sm text-gray-500">
                  <span className="font-medium text-gray-700">Eligibility:</span> {eligibility}
                </p>

                <p className="mt-3 text-xs text-gray-400">
                  <span className="font-medium text-gray-600">Tags:</span>{" "}
                  {categories.map((c) => categoryLabels[c] ?? c).join(" · ")}
                </p>

                <Link
                  to={`/grants/apply/${id}`}
                  className={`akka-btn mt-5 w-full block text-center text-sm font-medium px-4 py-2.5 rounded-lg ${themeStyles[theme].button}`}
                >
                  Apply for grant
                </Link>
              </article>
            )
          )}
        </div>
      </section>

      <section className="px-4 sm:px-8">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-600/85 to-orange-500/85 p-[1px]">
          <div className="rounded-3xl bg-black/85 px-8 py-10 sm:py-12 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Not sure which grant fits first?
            </h2>
            <p className="mt-3 text-gray-400 max-w-lg mx-auto text-sm">
              Share your startup on the home page — we review ideas for grant and investor fit and
              can point you to the shortest path to capital.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/#submit-idea"
                className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Submit your idea
              </a>
              <Link
                to="/startup-ideas"
                className="border border-white/35 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
              >
                Explore startup ideas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default GrantsPage
