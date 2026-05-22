import { Link } from "react-router-dom"
import learningImage from "../assets/learning-resources-photo.png"

const resources = [
  "MVP Building",
  "Pitch Decks",
  "Startup Marketing",
  "Fundraising Strategy",
]

const LearningResourcesSection = () => {
  return (
    <section id="learning-resources" className="px-4 sm:px-8 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="akka-img-wrap rounded-2xl h-[280px] sm:h-[320px] md:h-[380px] shadow-lg">
            <img
              src={learningImage}
              alt="Founders learning and collaborating together"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="text-white">
            <span className="inline-block text-sm font-semibold text-purple-300 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full mb-4">
              Startup Learning
            </span>
            <h2 className="akka-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
              Learning Resources for Founders
            </h2>
            <p className="mt-5 text-gray-300 text-lg leading-relaxed">
              Learn how to build, grow, and fund your startup.
            </p>

            <ul className="mt-8 space-y-4">
              {resources.map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-200">
                  <span className="w-6 h-6 rounded-full bg-purple-500/25 border border-purple-400/40 text-purple-300 flex items-center justify-center shrink-0 text-sm font-bold">
                    ✓
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/blog"
              className="akka-btn inline-block mt-8 bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700"
            >
              Explore Resources →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LearningResourcesSection
