import { Link } from "react-router-dom"
import sectionImage from "../assets/startup-office.png"

const TwoColumnSection = () => {
  return (
    <section className="px-4 sm:px-8 pb-20">
      <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-purple-100/80 via-white/95 to-orange-100/80 p-1 shadow-lg">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center bg-white rounded-3xl p-6 sm:p-10 overflow-hidden">
          <div className="akka-img-wrap rounded-2xl shadow-md min-h-[260px] h-full">
            <img
              src={sectionImage}
              alt="Modern startup office with team collaborating"
              className="w-full h-full min-h-[320px] object-cover"
            />
          </div>

          <div className="text-gray-800">
            <span className="inline-block text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full mb-4">
              Why Akka Startup
            </span>
            <h2 className="akka-heading akka-heading-dark text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              Connect With Grants, Investors & Mentors
            </h2>
            <p className="mt-5 text-gray-600 text-lg leading-relaxed">
              Akka Startup helps founders discover funding opportunities, pitch to
              investors, and grow with expert mentorship — all in one platform built
              for early-stage startups.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-600 shrink-0" />
                Access verified grant programs
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                Meet angel investors and VCs
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-600 shrink-0" />
                Get guidance from industry mentors
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/grants"
                className="akka-btn bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
              >
                Explore Grants
              </Link>
              <Link
                to="/about"
                className="akka-btn-outline border border-gray-300 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-50"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TwoColumnSection
