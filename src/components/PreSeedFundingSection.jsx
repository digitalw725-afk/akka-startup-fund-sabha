import { Link } from "react-router-dom"

const processSteps = [
  {
    step: "01",
    title: "Investor Discovery",
    description: "Find angel investors and pre-seed funds matched to your startup stage.",
    theme: "purple",
    arcClass: "border-t-purple-600 border-l-purple-600",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-9 h-9 text-purple-600">
        <path d="M9 18h6M10 22h4M12 2a6 6 0 0 0-4 10.5V15h8v-2.5A6 6 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Pitch Deck Submission",
    description: "Share your pitch deck with investors actively scouting early-stage deals.",
    theme: "orange",
    arcClass: "border-t-orange-500 border-r-orange-500",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-9 h-9 text-orange-500">
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z" />
        <path d="M14 3v6h6M8 13h2M8 17h6" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Founder Matching",
    description: "Get matched with mentors, co-founders, and advisors in your industry.",
    theme: "purple",
    arcClass: "border-t-purple-400 border-l-purple-400 border-r-purple-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-9 h-9 text-purple-500">
        <circle cx="9" cy="7" r="3" />
        <circle cx="17" cy="7" r="3" />
        <path d="M4 20c0-3 2.2-5 5-5s5 2 5 5M14 20c0-2.5 1.8-4 4-4" />
      </svg>
    ),
  },
  {
    step: "04",
    title: "Secure Funding",
    description: "Showcase your startup, get alerts, and close pre-seed funding opportunities.",
    theme: "orange",
    arcClass: "border-t-orange-400 border-r-orange-400",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-9 h-9 text-orange-500">
        <path d="M8 21h8M12 17v4M6 4h12l1 8H5l1-8ZM7 4V2h10v2" />
      </svg>
    ),
  },
]

const themeStyles = {
  purple: { arrow: "text-purple-500" },
  orange: { arrow: "text-orange-500" },
}

const StepArrow = ({ colorClass }) => (
  <svg
    viewBox="0 0 48 24"
    fill="none"
    className={`w-10 h-5 shrink-0 hidden lg:block ${colorClass}`}
    aria-hidden="true"
  >
    <path
      d="M2 12h36m0 0-6-6m6 6-6 6"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const PreSeedFundingSection = () => {
  return (
    <section className="px-4 sm:px-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl border border-white/20 bg-black/40 backdrop-blur-md p-8 sm:p-12 text-center shadow-lg">
          <h2 className="akka-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-wide uppercase">
            Get Pre-Seed Funding Opportunities
          </h2>
          <p className="mt-4 text-gray-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Connect with angel investors, pre-seed VCs, accelerators, and startup funds.
          </p>
        </div>

        <div className="mt-10 p-6 sm:p-10">
          <div className="flex h-1.5 rounded-full overflow-hidden mb-10 sm:mb-12">
            <div className="flex-1 bg-purple-600" />
            <div className="flex-1 bg-orange-500" />
            <div className="flex-1 bg-purple-400" />
            <div className="flex-1 bg-orange-400" />
          </div>

          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-10 lg:gap-2">
            {processSteps.map((item, index) => (
              <div key={item.step} className="flex flex-col lg:flex-row items-center lg:items-start flex-1">
                <div className="flex flex-col items-center text-center max-w-[220px]">
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32">
                    <div
                      className={`absolute inset-0 rounded-full border-[5px] border-transparent ${item.arcClass}`}
                    />
                    <div className="absolute inset-2 rounded-full bg-black/40 backdrop-blur-sm border border-white/15 shadow-md flex items-center justify-center">
                      {item.icon}
                    </div>
                  </div>

                  <p className="mt-5 text-sm font-bold text-white tracking-wide">
                    STEP {item.step}
                  </p>
                  <h3 className="mt-2 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-300 leading-relaxed">{item.description}</p>
                </div>

                {index < processSteps.length - 1 && (
                  <StepArrow colorClass={themeStyles[item.theme].arrow} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/investors"
            className="akka-btn bg-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-purple-700"
          >
            Explore
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PreSeedFundingSection
