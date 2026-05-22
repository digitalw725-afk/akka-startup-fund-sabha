import { useEffect, useState } from "react"
import founderFemale1 from "../assets/images (3).jpg"
import founderMale from "../assets/images (5).jpg"
import founderFemale2 from "../assets/images (4).jpg"

const stories = [
  {
    quote:
      "From a college project to funded startup — Akka Startup Fund Sabha helped us connect with our first investor.",
    name: "Priya Sharma",
    role: "Co-founder, EduTrack",
    highlight: "Pre-seed funded",
    gender: "female",
    image: founderFemale1,
    imagePosition: "object-[28%_center]",
  },
  {
    quote:
      "We discovered a government grant and an accelerator program on Akka Startup. Within months, we launched our MVP and secured mentorship.",
    name: "Rahul Mehta",
    role: "Founder, AgriNova",
    highlight: "Accelerator accepted",
    gender: "male",
    image: founderMale,
    imagePosition: "object-[35%_center]",
  },
  {
    quote:
      "The platform made investor discovery simple. Our pitch deck reached the right angels, and we closed our first funding round.",
    name: "Ananya Reddy",
    role: "CEO, HealthBridge",
    highlight: "Angel round closed",
    gender: "female",
    image: founderFemale2,
    imagePosition: "object-center",
  },
]

const SuccessStoriesSection = () => {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % stories.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (index) => {
    setActive((index + stories.length) % stories.length)
  }

  return (
    <section className="px-4 sm:px-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="akka-heading text-3xl sm:text-4xl font-bold text-white">
            Founder Success Stories
          </h2>
          <p className="mt-4 text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Read stories of startup founders who raised funding, joined accelerators,
            and built successful products.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-black/40 backdrop-blur-md shadow-lg">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {stories.map(
                ({ quote, name, role, highlight, gender, image, imagePosition }) => (
                  <article
                    key={name}
                    className="min-w-full shrink-0 p-6 sm:p-10"
                  >
                    <div className="grid md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
                      <div className="akka-img-wrap rounded-2xl h-64 sm:h-72 md:h-80 border border-white/10 shadow-lg">
                        <img
                          src={image}
                          alt={`${name}, ${gender} founder — ${role}`}
                          className={`w-full h-full object-cover ${imagePosition}`}
                        />
                      </div>

                      <div className="flex flex-col text-center md:text-left">
                        <span
                          className="text-4xl text-purple-400/80 leading-none"
                          aria-hidden="true"
                        >
                          "
                        </span>
                        <blockquote className="mt-2 text-lg sm:text-xl text-white leading-relaxed font-medium">
                          {quote}
                        </blockquote>
                        <span className="mt-5 inline-block text-xs font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full w-fit mx-auto md:mx-0">
                          {highlight}
                        </span>
                        <div className="mt-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
                          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-purple-400/50 mx-auto md:mx-0 shrink-0">
                            <img
                              src={image}
                              alt=""
                              className={`w-full h-full object-cover ${imagePosition}`}
                              aria-hidden="true"
                            />
                          </div>
                          <div>
                            <p className="font-semibold text-white">{name}</p>
                            <p className="text-sm text-gray-400">{role}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => goTo(active - 1)}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 border border-white/20 text-white hover:bg-purple-600 transition-colors flex items-center justify-center z-10"
            aria-label="Previous story"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 border border-white/20 text-white hover:bg-purple-600 transition-colors flex items-center justify-center z-10"
            aria-label="Next story"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {stories.map((story, index) => (
            <button
              key={story.name}
              type="button"
              onClick={() => setActive(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === active
                  ? "w-8 bg-purple-500"
                  : "w-2.5 bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to story ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SuccessStoriesSection
