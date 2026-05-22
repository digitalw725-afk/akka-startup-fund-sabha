import { Link } from "react-router-dom"
import { allCommunities, communityThemeStyles } from "../data/communitiesCatalog"
import CommunityActionButtons from "../components/CommunityActionButtons"

const CommunityPage = () => (
  <div className="pb-20">
    <section className="px-4 sm:px-8 pt-12 pb-10">
      <div className="max-w-6xl mx-auto text-center">
        <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full">
          Communities
        </span>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
          Join an Akka Startup community
        </h1>
        <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Student clubs, founder hubs, incubation circles, and focused cohorts — each with a faculty
          or mentor lead, clear cadence, and a path to grants and investors through Akka Startup Fund Sabha.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/#submit-idea"
            className="akka-btn bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700"
          >
            Submit your startup
          </Link>
          <Link
            to="/contact"
            className="akka-btn-outline border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10"
          >
            Ask about joining
          </Link>
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-12">
      <div className="max-w-6xl mx-auto rounded-3xl border border-white/15 bg-black/40 backdrop-blur-md p-8 sm:p-10">
        <h2 className="text-xl font-bold text-white text-center sm:text-left">
          How communities work on Akka
        </h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6 text-sm text-gray-300">
          <p>
            <strong className="text-white">1. Pick a fit</strong> — student, founder, incubator, or specialty circle below.
          </p>
          <p>
            <strong className="text-white">2. Request to join</strong> — fill the form; admin reviews your application.
          </p>
          <p>
            <strong className="text-white">3. Engage</strong> — meet members, attend sessions, unlock grants and investors.
          </p>
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 space-y-16">
      {allCommunities.map((community) => {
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
          meetingCadence,
          location,
          whoFor,
          requirements,
          howToJoin,
        } = community
        const ts = communityThemeStyles[community.theme]

        return (
          <article
            key={id}
            id={id}
            className="max-w-6xl mx-auto scroll-mt-28 rounded-3xl border border-white/15 bg-black/35 overflow-hidden shadow-xl"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="akka-img-wrap h-64 lg:h-auto min-h-[280px]">
                <img
                  src={image}
                  alt={`${facultyName} — ${communityName}`}
                  className={`w-full h-full object-cover ${imagePosition}`}
                />
              </div>
              <div className="p-8 sm:p-10 text-white flex flex-col">
                <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full w-fit ${ts.badge}`}>
                  {members}
                </span>
                <h2 className="mt-4 text-2xl sm:text-3xl font-bold">{communityName}</h2>
                <p className="mt-2 text-purple-300 font-medium">{facultyName}</p>
                <p className="text-sm text-gray-400">{designation}</p>
                <p className="mt-4 text-gray-300 leading-relaxed">{description}</p>

                <dl className="mt-6 space-y-3 text-sm">
                  <div>
                    <dt className="text-gray-500 font-medium">Schedule</dt>
                    <dd className="text-gray-200 mt-0.5">{meetingCadence}</dd>
                  </div>
                  <div>
                    <dt className="text-gray-500 font-medium">Where</dt>
                    <dd className="text-gray-200 mt-0.5">{location}</dd>
                  </div>
                  <div>
                    <dt className="text-gray-500 font-medium">Who it is for</dt>
                    <dd className="text-gray-200 mt-0.5">{whoFor}</dd>
                  </div>
                </dl>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-white">Requirements</h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-gray-400 list-disc list-inside">
                    {requirements.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-white">How to join</h3>
                  <ol className="mt-2 space-y-1.5 text-sm text-gray-400 list-decimal list-inside">
                    {howToJoin.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>

                <CommunityActionButtons community={community} />
              </div>
            </div>
          </article>
        )
      })}
    </section>

    <section className="px-4 sm:px-8 pt-8">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-600/85 to-orange-500/85 p-[1px]">
        <div className="rounded-3xl bg-black/85 px-8 py-10 text-center">
          <p className="text-white font-semibold text-lg">Start a new campus chapter?</p>
          <p className="mt-2 text-gray-400 text-sm max-w-lg mx-auto">
            Faculty and innovation cells can partner with Akka Startup to list a community here and connect students to grants and investors.
          </p>
          <Link
            to="/contact"
            className="akka-btn inline-block mt-6 bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100"
          >
            Partner with us
          </Link>
        </div>
      </div>
    </section>
  </div>
)

export default CommunityPage
