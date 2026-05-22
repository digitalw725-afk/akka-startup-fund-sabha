import { Link } from "react-router-dom"
import { allCommunities, communityThemeStyles } from "../data/communitiesCatalog"

const homeCommunities = allCommunities.slice(0, 3)

const CommunitySection = () => {
  return (
    <section className="px-4 sm:px-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl border border-white/20 bg-black/40 backdrop-blur-md p-8 sm:p-12 text-center shadow-lg mb-10">
          <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full mb-4">
            Startup Networking Hub
          </span>
          <h2 className="akka-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-wide">
            Join Our Founder Communities
          </h2>
          <p className="mt-4 text-gray-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Connect with students, network with founders, learn from faculty mentors,
            and join startup clubs built for the next generation of entrepreneurs.
          </p>
          <Link
            to="/community"
            className="akka-btn inline-block mt-6 bg-purple-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700"
          >
            View all communities
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {homeCommunities.map((community) => {
            const {
              id,
              communityName,
              facultyName,
              designation,
              description,
              members,
              image,
              imagePosition,
              theme,
            } = community

            return (
              <article
                key={id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col"
              >
                <div className="akka-img-wrap h-44 sm:h-48">
                  <img
                    src={image}
                    alt={`${facultyName}, faculty mentor for ${communityName}`}
                    className={`w-full h-full object-cover ${imagePosition}`}
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="akka-card-title text-lg font-bold text-gray-900 leading-snug">
                    {communityName}
                  </h3>
                  <p className="mt-2 font-semibold text-gray-800">{facultyName}</p>
                  <p className="text-sm text-purple-600 font-medium">{designation}</p>
                  <p className="mt-3 text-gray-600 text-sm leading-relaxed flex-1">
                    {description}
                  </p>
                  <p
                    className={`mt-4 inline-block text-xs font-semibold px-3 py-1 rounded-full w-fit ${communityThemeStyles[theme].badge}`}
                  >
                    {members}
                  </p>
                  <Link
                    to={`/community#${id}`}
                    className={`akka-btn mt-5 w-full text-center text-sm font-medium px-4 py-2.5 rounded-lg ${communityThemeStyles[theme].button}`}
                  >
                    Explore community
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CommunitySection
