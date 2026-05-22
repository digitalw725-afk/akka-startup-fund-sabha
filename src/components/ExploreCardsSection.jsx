import { Link } from "react-router-dom"

const cards = [
  {
    title: "Government Grants",
    description:
      "Discover national and state-level grants designed to support early-stage startups and innovation.",
    tag: "Grants",
    path: "/grants",
    theme: "purple",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
        <path d="M12 4 4 8v8l8 4 8-4V8l-8-4Z" />
        <path d="M4 8l8 4 8-4M12 12v8" />
      </svg>
    ),
  },
  {
    title: "Angel Investors",
    description:
      "Connect with verified angel investors and pre-seed funds looking for promising startup ideas.",
    tag: "Investors",
    path: "/investors",
    theme: "orange",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
        <path d="M4 20V8l8-4 8 4v12" />
        <path d="M9 20v-6h6v6" />
        <path d="M9 10h6" />
      </svg>
    ),
  },
  {
    title: "Startup Ideas",
    description:
      "Browse curated startup concepts and inspiration across fintech, healthtech, SaaS, and more.",
    tag: "Ideas",
    path: "/startup-ideas",
    theme: "purple",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
      </svg>
    ),
  },
  {
    title: "Incubators & Programs",
    description:
      "Join accelerator and incubator programs that offer mentorship, workspace, and seed funding.",
    tag: "Programs",
    path: "/about",
    theme: "orange",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 11h16" />
      </svg>
    ),
  },
]

const themeStyles = {
  purple: {
    icon: "bg-purple-100 text-purple-700",
    tag: "bg-purple-100 text-purple-700",
    button: "bg-purple-600 hover:bg-purple-700 text-white",
  },
  orange: {
    icon: "bg-orange-100 text-orange-700",
    tag: "bg-orange-100 text-orange-700",
    button: "bg-orange-500 hover:bg-orange-600 text-white",
  },
}

const ExploreCardsSection = () => {
  return (
    <section className="px-4 sm:px-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="akka-heading text-3xl sm:text-4xl font-bold text-white">
            Explore Opportunities
          </h2>
          <p className="mt-4 text-gray-300 text-lg max-w-2xl mx-auto">
            Find the right funding, mentorship, and resources to grow your startup
            from idea to launch.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map(({ title, description, tag, path, theme, icon }) => (
            <article
              key={title}
              className="bg-white rounded-2xl p-6 shadow-lg flex flex-col"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${themeStyles[theme].icon}`}
                >
                  {icon}
                </div>
                <h3 className="akka-card-title text-lg font-bold text-gray-900 leading-snug pt-1">
                  {title}
                </h3>
              </div>

              <p className="mt-4 text-gray-600 text-sm leading-relaxed flex-1">
                {description}
              </p>

              <span
                className={`inline-block mt-5 text-xs font-semibold px-3 py-1 rounded-full w-fit ${themeStyles[theme].tag}`}
              >
                {tag}
              </span>

              <Link
                to={path}
                className={`akka-btn mt-5 text-center text-sm font-medium px-4 py-2.5 rounded-lg ${themeStyles[theme].button}`}
              >
                Explore
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExploreCardsSection
