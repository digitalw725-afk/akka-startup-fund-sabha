import { Link } from "react-router-dom"
import ideaHubImage from "../assets/images.jpg"

const explorePillars = [
  {
    title: "Government Grants",
    tag: "Grants",
    path: "/grants",
    theme: "purple",
    summary:
      "National and state programs exist to derisk innovation for early-stage teams. Align your idea with the right eligibility — women founders, students, AI, rural impact, manufacturing — before you pitch.",
    details: [
      "Filter opportunities by founder profile and sector, not generic lists.",
      "Pair grant discovery with MVPs so milestones match application timelines.",
      "Combine public funding with private investors once traction is clearer.",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M12 4 4 8v8l8 4 8-4V8l-8-4Z" />
        <path d="M4 8l8 4 8-4M12 12v8" />
      </svg>
    ),
  },
  {
    title: "Angel Investors",
    tag: "Investors",
    path: "/investors",
    theme: "orange",
    summary:
      "Angels and pre-seed funds look for clarity — problem, market, wedge, team. Startup ideas that read like hypotheses with evidence travel faster through warm intros.",
    details: [
      "Shape a one-page narrative before a full pitch deck revision.",
      "Use our investor paths to practise how you articulate risk and milestones.",
      "Join founder communities where peer referrals surface the right introductions.",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <path d="M4 20V8l8-4 8 4v12" />
        <path d="M9 20v-6h6v6" />
        <path d="M9 10h6" />
      </svg>
    ),
  },
  {
    title: "Startup Idea Discovery",
    tag: "Ideas",
    path: "#idea-sectors",
    theme: "purple",
    summary:
      "Use curated inspiration across fintech, healthtech, edtech, SaaS, and agritech — not to copy, but to stress-test novelty, feasibility, and your unfair advantage.",
    details: [
      "Contrast similar ideas globally vs. India-first execution advantages.",
      "Note regulatory and distribution realities by sector.",
      "Shortlist wedges you can prototype in weeks, not quarters.",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
      </svg>
    ),
  },
  {
    title: "Incubators & Programs",
    tag: "Programs",
    path: "/about",
    theme: "orange",
    summary:
      "Structured programs compress learning cycles — mentorship, cohort peers, Demo Days, and sometimes seed through SAFEs or convertible notes.",
    details: [
      "Map program themes to your stage: idea, MVP, pilots, revenue.",
      "Expect application windows; keep a reusable startup profile ready.",
      "Blend program outputs with investor and grant timelines on one roadmap.",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 11h16" />
      </svg>
    ),
  },
]

const sectors = [
  {
    name: "Fintech & payments",
    ideas: ["Embedded BNPL for B2B services", "SMB cash-flow forecasting API", "Regulatory sandbox experiments"],
    theme: "purple",
  },
  {
    name: "Healthtech & wellness",
    ideas: ["Chronic-care adherence nudges", "Clinic-first EMR-lite", "At-home diagnostics logistics"],
    theme: "orange",
  },
  {
    name: "Edtech & skilling",
    ideas: ["Vernacular micro-credentials", "Teacher copilot tooling", "Placement analytics for campuses"],
    theme: "purple",
  },
  {
    name: "SaaS & developer tools",
    ideas: ["Vertical workflow automation", "India datacenter-ready APIs", "Open-core observability for SMBs"],
    theme: "orange",
  },
  {
    name: "Agri / climate / rural",
    ideas: ["Mandi price intelligence", "Micro-irrigation financing", "Cold-chain footprint reduction"],
    theme: "purple",
  },
  {
    name: "AI & frontier",
    ideas: ["Document-heavy sector copilots", "Evaluated small models", "Responsible data-sharing fabric"],
    theme: "orange",
  },
]

const roadmapSteps = [
  {
    step: "1",
    title: "Clarify the idea",
    text: "Frame problem, user, wedge, and what you validate first — align with Inspiration below.",
  },
  {
    step: "2",
    title: "Match financing paths",
    text: "Grants for milestones, angels for scalable bets, programs for mentorship and introductions.",
  },
  {
    step: "3",
    title: "Submit & sharpen",
    text: "Use the home Startup Idea form so reviewers can steer you toward grants or investors.",
  },
]

const themeStyles = {
  purple: {
    iconBox: "bg-purple-100 text-purple-700",
    tag: "bg-purple-100 text-purple-700",
    btn: "bg-purple-600 hover:bg-purple-700 text-white",
    border: "border-purple-500/25",
    sectorCard: "border-purple-500/20 bg-purple-500/5",
  },
  orange: {
    iconBox: "bg-orange-100 text-orange-700",
    tag: "bg-orange-100 text-orange-700",
    btn: "bg-orange-500 hover:bg-orange-600 text-white",
    border: "border-orange-500/25",
    sectorCard: "border-orange-500/20 bg-orange-500/5",
  },
}

const StartupIdeasPage = () => (
  <div className="pb-20">
    <section className="px-4 sm:px-8 pt-12 pb-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full">
            Explore Opportunities
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Explore startup ideas — and where they lead
          </h1>
          <p className="mt-6 text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            The same pillars you see on the home Explore cards — grants, angels, curated ideas,
            and programs — describe how founders move from inspiration to funded reality. Below is
            a deeper guide tailored to scouting and shaping your next venture on Akka Startup.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/#submit-idea"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Submit your idea
            </a>
            <Link
              to="/grants"
              className="border border-white/30 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Browse grants
            </Link>
            <Link
              to="/investors"
              className="border border-orange-400/40 text-orange-200 px-6 py-3 rounded-lg font-medium hover:bg-orange-500/10 transition-colors"
            >
              Meet investors
            </Link>
          </div>
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
        <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl h-64 sm:h-80 lg:h-96">
          <img
            src={ideaHubImage}
            alt="Founders brainstorming startup ideas together"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Why Explore starts with ideas</h2>
          <p className="mt-5 text-gray-300 leading-relaxed">
            Opportunities on Akka Startup are connected: grants reward clarity, angels back teams that
            can execute, incubators shorten time-to-feedback, and your submitted idea ties it together
            for our side to orient you correctly.
          </p>
          <p className="mt-4 text-gray-400 text-sm leading-relaxed">
            Use this page as your map. Pick a pillar to go deep, skim sectors for prompts, then
            return to the home flow to Submit Startup or jump to Grants / Investors when you know
            your next bottleneck.
          </p>
          <Link
            to="/"
            className="inline-block mt-6 text-purple-400 font-medium hover:text-purple-300 transition-colors"
          >
            ← Back to home Explore Opportunities
          </Link>
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-2xl sm:text-3xl font-bold text-white mb-4">
          The four pillars of Explore
        </h2>
        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-12">
          Each block mirrors the Explore card on your homepage — with extra context so you know what to do next.
        </p>

        <div className="space-y-12">
          {explorePillars.map((pillar, i) => {
            const ts = themeStyles[pillar.theme]
            const isEven = i % 2 === 0
            return (
              <article
                key={pillar.title}
                className={`rounded-3xl border ${ts.border} bg-black/35 backdrop-blur-sm p-6 sm:p-10`}
              >
                <div className={`grid md:grid-cols-2 gap-8 ${isEven ? "" : "md:[direction:rtl]"} [&>*]:[direction:ltr]`}>
                  <div>
                    <div className={`inline-flex items-center gap-3 ${ts.iconBox} w-14 h-14 rounded-xl justify-center [&_svg]:shrink-0`}>
                      {pillar.icon}
                    </div>
                    <h3 className="mt-4 text-xl sm:text-2xl font-bold text-white">{pillar.title}</h3>
                    <span className={`inline-block mt-3 text-xs font-semibold px-3 py-1 rounded-full ${ts.tag}`}>
                      {pillar.tag}
                    </span>
                    <p className="mt-4 text-gray-300 leading-relaxed">{pillar.summary}</p>
                    <ul className="mt-6 space-y-3 text-gray-400 text-sm">
                      {pillar.details.map((line) => (
                        <li key={line} className="flex gap-2">
                          <span className={`shrink-0 ${pillar.theme === "purple" ? "text-purple-400" : "text-orange-400"}`}>•</span>
                          {line}
                        </li>
                      ))}
                    </ul>
                    {pillar.path.startsWith("#") ? (
                      <a
                        href={pillar.path}
                        className={`inline-block mt-8 text-center text-sm font-medium px-5 py-2.5 rounded-lg transition-colors ${ts.btn}`}
                      >
                        View sectors
                      </a>
                    ) : (
                      <Link
                        to={pillar.path}
                        className={`inline-block mt-8 text-center text-sm font-medium px-5 py-2.5 rounded-lg transition-colors ${ts.btn}`}
                      >
                        Explore
                      </Link>
                    )}
                  </div>
                  <div className={`rounded-2xl min-h-[200px] ${pillar.theme === "purple" ? "bg-purple-500/10 border border-purple-500/15" : "bg-orange-500/10 border border-orange-500/15"} flex items-center justify-center p-8`}>
                    <p className="text-gray-400 text-center text-sm leading-relaxed italic">
                      {pillar.theme === "purple"
                        ? "Start here when your idea already has shape and you want capital or pilots."
                        : "Use this pillar when introductions, mentorship, or program structure accelerate you faster than cash alone."}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>

    <section id="idea-sectors" className="px-4 sm:px-8 pb-16 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
          Curated idea prompts by sector
        </h2>
        <p className="mt-4 text-gray-400 text-center max-w-2xl mx-auto">
          Lightweight sparks — remix for India context, regulation, and your distribution edge.
        </p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((sector) => (
            <div
              key={sector.name}
              className={`rounded-2xl border p-6 ${themeStyles[sector.theme].sectorCard}`}
            >
              <h3 className={`font-bold text-lg ${sector.theme === "purple" ? "text-purple-200" : "text-orange-100"}`}>
                {sector.name}
              </h3>
              <ul className="mt-4 space-y-2 text-gray-300 text-sm">
                {sector.ideas.map((idea) => (
                  <li key={idea}>↳ {idea}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8 pb-16">
      <div className="max-w-6xl mx-auto rounded-3xl border border-white/15 bg-black/40 backdrop-blur-md p-8 sm:p-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
          From browsing ideas to traction
        </h2>
        <div className="mt-10 grid md:grid-cols-3 gap-8">
          {roadmapSteps.map(({ step, title, text }) => (
            <div key={step} className="text-center md:text-left">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-purple-600/80 text-white font-bold text-lg">
                {step}
              </span>
              <h3 className="mt-4 font-bold text-white text-lg">{title}</h3>
              <p className="mt-2 text-gray-400 text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="px-4 sm:px-8">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-600/85 to-orange-500/85 p-[1px]">
        <div className="rounded-3xl bg-black/85 px-8 py-10 sm:py-12 text-center">
          <p className="text-white font-semibold text-xl">Ready when your idea has a headline and a wedge</p>
          <p className="mt-3 text-gray-400 max-w-xl mx-auto text-sm">
            Submit via the homepage form, browse grants for match, then line up angels or accelerator applications.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/#submit-idea"
              className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Submit startup idea
            </a>
            <Link
              to="/about"
              className="border border-white/35 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
            >
              Programs & incubator fit
            </Link>
          </div>
        </div>
      </div>
    </section>
  </div>
)

export default StartupIdeasPage
