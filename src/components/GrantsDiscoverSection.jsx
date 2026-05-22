import { Link } from "react-router-dom"
import { getHomeFeaturedGrants, themeStyles } from "../data/grantsCatalog"

const GrantsDiscoverSection = () => {
  const featuredGrants = getHomeFeaturedGrants()

  return (
    <section className="px-4 sm:px-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl border border-white/20 bg-black/40 backdrop-blur-md p-8 sm:p-12 text-center shadow-lg">
          <h2 className="akka-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-wide uppercase">
            Grants for Student Founders
          </h2>
          <p className="mt-4 text-gray-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            A preview of student and Akka Startup grant programs. See every scheme, filter by
            category, and apply on our full grants page.
          </p>
          <Link
            to="/grants"
            className="akka-btn inline-block mt-6 bg-purple-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700"
          >
            View all grants &amp; apply →
          </Link>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGrants.map(({ id, badge, title, description, amount, theme }) => (
            <article
              key={id}
              className="bg-white rounded-2xl p-6 shadow-lg flex flex-col"
            >
              <span
                className={`inline-block text-xs font-semibold px-3 py-1 rounded-full w-fit ${themeStyles[theme].badge}`}
              >
                {badge}
              </span>

              <h3 className="akka-card-title mt-4 text-lg font-bold text-gray-900 leading-snug">
                {title}
              </h3>

              <p className="mt-3 text-gray-600 text-sm leading-relaxed flex-1 line-clamp-3">
                {description}
              </p>

              <p className="mt-4 text-base font-bold text-gray-900">{amount}</p>

              <Link
                to="/grants"
                className="akka-btn-outline mt-5 w-full block text-center text-sm font-medium px-4 py-2.5 rounded-lg border border-purple-600 text-purple-700 hover:bg-purple-50"
              >
                See details on grants page
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GrantsDiscoverSection
