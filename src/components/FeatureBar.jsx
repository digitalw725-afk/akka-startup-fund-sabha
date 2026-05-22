import { Link } from "react-router-dom"

const items = [
  {
    label: "Funding",
    path: "/grants",
    theme: "purple",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <circle cx="7" cy="7" r="2" />
        <circle cx="17" cy="7" r="2" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    ),
  },
  {
    label: "Grants",
    path: "/grants",
    theme: "orange",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <path d="M12 4 4 8v8l8 4 8-4V8l-8-4Z" />
        <path d="M4 8l8 4 8-4M12 12v8" />
      </svg>
    ),
  },
  {
    label: "Startups",
    path: "/startup-ideas",
    theme: "purple",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
      </svg>
    ),
  },
  {
    label: "Investors",
    path: "/investors",
    theme: "orange",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <path d="M4 20V8l8-4 8 4v12" />
        <path d="M9 20v-6h6v6" />
        <path d="M9 10h6" />
      </svg>
    ),
  },
  {
    label: "Mentors",
    path: "/about",
    theme: "purple",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 11h16" />
      </svg>
    ),
  },
  {
    label: "Members",
    path: "/register",
    theme: "orange",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
        <circle cx="9" cy="9" r="2.5" />
        <circle cx="16" cy="10" r="2" />
        <path d="M4 18c0-2.5 2.2-4 5-4s5 1.5 5 4M13 18c0-2 1.5-3.5 3.5-3.5" />
      </svg>
    ),
  },
]

const themeStyles = {
  purple: {
    box: "bg-purple-100 text-purple-700",
    hover: "hover:bg-purple-50",
  },
  orange: {
    box: "bg-orange-100 text-orange-700",
    hover: "hover:bg-orange-50",
  },
}

const FeatureBar = () => {
  return (
    <section className="px-4 sm:px-8 pb-16 -mt-6">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-100/80 via-white/90 to-orange-100/80 p-1 shadow-lg">
        <div className="flex flex-col sm:flex-row items-stretch bg-white rounded-3xl shadow-md overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
          {items.map(({ label, path, theme, icon }) => (
            <Link
              key={label}
              to={path}
              className={`flex-1 flex items-center justify-center gap-3 py-5 px-4 ${themeStyles[theme].hover}`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${themeStyles[theme].box}`}
              >
                {icon}
              </div>
              <span className="text-gray-700 font-medium text-sm sm:text-base whitespace-nowrap">
                {label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeatureBar
