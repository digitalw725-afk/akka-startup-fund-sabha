import { Link } from "react-router-dom"
import heroImage from "../assets/startup-office.png"

const pillars = [
  {
    title: "Government & private grants",
    description:
      "Explore filtered grant opportunities for government, women founders, students, AI, and rural startups — all in one discovery flow.",
    theme: "purple",
  },
  {
    title: "Investors & pre-seed funding",
    description:
      "Connect with angel investors, early-stage VCs, and accelerator programs. Submit your deck and follow a clear path from idea to investor conversations.",
    theme: "orange",
  },
  {
    title: "Startup ideas & submission",
    description:
      "Browse curated ideas and submit your own startup through our form on the home page. Get reviewed and matched with grants and mentors.",
    theme: "purple",
  },
  {
    title: "Learning & mentorship",
    description:
      "Resources on MVP building, pitch decks, startup marketing, and fundraising strategy — designed for founders going from idea to traction.",
    theme: "orange",
  },
  {
    title: "Student & founder communities",
    description:
      "Join startup clubs, network with peers, and learn from faculty mentors through campus-style communities built for the next generation.",
    theme: "purple",
  },
  {
    title: "Success stories",
    description:
      "Read how founders raised funding, joined accelerators, and shipped products with support from the ecosystem around Akka Startup.",
    theme: "orange",
  },
]

const audience = [
  {
    title: "Early-stage founders",
    bullets: [
      "Pre-seed and seed teams looking for grants and angels",
      "Founders validating MVPs and preparing pitch materials",
    ],
  },
  {
    title: "Students & campuses",
    bullets: [
      "Startup clubs and innovation cells seeking structure",
      "Student founders connecting with mentors and programs",
    ],
  },
  {
    title: "Investors & programs",
    bullets: [
      "Angels and firms scouting dealflow",
      "Accelerators and incubators publishing opportunities",
    ],
  },
]

const stats = [
  { value: "One platform", label: "Grants, investors, ideas & learning" },
  { value: "Structured journey", label: "Submit → review → connect" },
  { value: "India-focused", label: "Programs aligned with local ecosystems" },
]

const faqs = [
  {
    q: "What is Akka Startup Fund Sabha?",
    a: "It is a founder-focused platform to discover grants, meet pre-seed investors, browse startup ideas, learn from resources, join communities, and follow success stories — designed as one journey instead of scattered tabs and PDFs.",
  },
  {
    q: "Is using the website free?",
    a: "Browsing grants, investors, the blog, and public pages is free. Partner programs, grants, and investor deals have their own eligibility and fees on the official side — we help you find the right fit, not replace those portals.",
  },
  {
    q: "How do I get matched to grants or investors?",
    a: "Use filtered discovery on the Grants and Investors pages, then submit your startup idea from the homepage. That gives mentors context to suggest programs or warm intros when there is a good match.",
  },
  {
    q: "Who can join Akka communities?",
    a: "Students, early founders, incubator teams, and specialty cohorts each have a community with listed requirements. Open the Community page for schedules, locations, and how to join each group.",
  },
  {
    q: "How are startup ideas reviewed?",
    a: "Ideas submitted through the form are reviewed for clarity, stage, and fit with available grants and programs. You may be asked for a short follow-up or deck link before intros are suggested.",
  },
  {
    q: "I represent an investor or accelerator — how do we collaborate?",
    a: "Use the Contact page with your thesis, cheque size, and sectors. We prioritize aligned programs that help founders at pre-seed and seed in India.",
  },
  {
    q: "Are you affiliated with the government?",
    a: "We aggregate and explain public schemes alongside private programs. Always verify deadlines and rules on official government or scheme websites before you apply.",
  },
  {
    q: "Where can I read more about building and pitching?",
    a: "Use the Blog for longer guides and the Learning Resources section on the homepage for quick topics. Both are meant to work together with your submissions.",
  },
]

const themeCard = {
  purple: "border-purple-500/30 bg-purple-500/10 border",
  orange: "border-orange-500/30 bg-orange-500/10 border",
}

const AboutPage = () => (
  <div className="pb-20">
    <section className="px-4 sm:px-8 pt-12 pb-16 md:pb-20">
      <div className="max-w-6xl mx-auto text-center">
        <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full">
          About Akka Startup Fund Sabha
        </span>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
          Where founders find funding, mentors, and momentum
        </h1>
        <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Akka Startup is a single place to discover startup grants, meet pre-seed investors,
          explore ideas, learn how to build and pitch, and join communities — so you spend
          less time searching and more time building.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/grants"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
          >
            Explore grants
          </Link>
          <Link
            to="/investors"
            className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
          >
            Meet investors
          </Link>
          <a
            href="/#submit-idea"
            className="border border-orange-400/50 text-orange-200 px-6 py-3 rounded-lg font-medium hover:bg-orange-500/10 transition-colors"
          >
            Submit your idea
          </a>
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl h-72 sm:h-96">
          <img
            src={heroImage}
            alt="Team collaborating on startup strategy at Akka Startup"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-white">
          <h2 className="text-3xl sm:text-4xl font-bold">Our mission</h2>
          <p className="mt-5 text-gray-300 text-lg leading-relaxed">
            We built Akka Startup Fund Sabha to close the gap between ambitious founders and
            the grants, angels, accelerators, and knowledge they need. Whether you are on a
            campus, at an incubator, or building nights and weekends — you deserve clear paths
            to capital and mentorship.
          </p>
          <p className="mt-4 text-gray-400 leading-relaxed">
            The platform mirrors what you already use on our home experience: curated
            opportunities, filtered grant discovery, a startup submission workflow, investor
            and pre-seed sections, founder resources, communities, and real success stories —
            woven into one cohesive journey.
          </p>
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16">
      <div className="max-w-6xl mx-auto rounded-3xl border border-white/15 bg-black/40 backdrop-blur-md p-8 sm:p-12">
        <h2 className="text-center text-2xl sm:text-3xl font-bold text-white">
          What you can do on Akka Startup
        </h2>
        <p className="mt-4 text-center text-gray-300 max-w-2xl mx-auto">
          Every major area of the website maps to an outcome: find money, sharpen your pitch,
          learn, submit your idea, and grow with peers.
        </p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map(({ title, description, theme }) => (
            <article
              key={title}
              className={`rounded-2xl p-6 ${themeCard[theme]}`}
            >
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="mt-3 text-gray-300 text-sm leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
          Who we serve
        </h2>
        <p className="mt-4 text-center text-gray-300 max-w-2xl mx-auto">
          The same toolkit supports different journeys — choose what matches you and dive in from the navbar or homepage.
        </p>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {audience.map(({ title, bullets }) => (
            <article
              key={title}
              className="bg-white rounded-2xl p-6 shadow-lg text-gray-800"
            >
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                {bullets.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-purple-600 shrink-0">✓</span>
                    {line}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-6">
        {stats.map(({ value, label }) => (
          <div
            key={value}
            className="text-center rounded-2xl border border-white/15 bg-black/30 px-6 py-8"
          >
            <p className="text-xl sm:text-2xl font-bold text-white">{value}</p>
            <p className="mt-2 text-sm text-gray-400">{label}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16" aria-labelledby="about-faq-heading">
      <div className="max-w-3xl mx-auto">
        <h2
          id="about-faq-heading"
          className="text-2xl sm:text-3xl font-bold text-white text-center"
        >
          Frequently asked questions
        </h2>
        <p className="mt-4 text-center text-gray-400 text-sm leading-relaxed">
          Quick answers about the platform, grants, communities, and how to get involved.
        </p>
        <div className="mt-10 space-y-3">
          {faqs.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-2xl border border-white/15 bg-black/40 backdrop-blur-sm open:border-purple-500/35 transition-colors"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 text-left font-medium text-white marker:content-none [&::-webkit-details-marker]:hidden">
                <span>{q}</span>
                <span className="shrink-0 text-purple-400 text-lg leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <div className="px-5 pb-4 pt-0 text-sm text-gray-300 leading-relaxed border-t border-white/10">
                <p className="pt-3">{a}</p>
              </div>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-gray-500">
          Still stuck?{" "}
          <Link to="/contact" className="text-purple-400 hover:text-purple-300 font-medium">
            Contact us
          </Link>{" "}
          or visit{" "}
          <Link to="/community" className="text-purple-400 hover:text-purple-300 font-medium">
            Communities
          </Link>
          .
        </p>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-8">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-600/90 to-orange-500/85 p-[1px] shadow-lg">
        <div className="rounded-3xl bg-black/80 backdrop-blur-sm px-8 py-12 sm:px-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Ready to take the next step?
          </h2>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto">
            Explore grants and investors, read founder stories on the homepage, submit your startup idea,
            or reach out through our contact section.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/startup-ideas"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-500 transition-colors"
            >
              Startup ideas
            </Link>
            <Link
              to="/blog"
              className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Learning resources
            </Link>
            <Link
              to="/contact"
              className="border border-white/40 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  </div>
)

export default AboutPage
