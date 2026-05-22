import { Link } from "react-router-dom"

const Hero = () => {
  return (
    <section className="text-white min-h-[calc(100vh-11rem)] flex items-center justify-center px-8">
      <div className="text-center max-w-3xl">
        <h1 className="akka-heading-hero text-6xl font-bold leading-tight">
          Discover Startup Grants & Pre-Seed Funding
        </h1>

        <p className="text-gray-400 mt-6 text-lg">
          Find startup ideas, investors, grants, incubators,
          and funding opportunities in one platform.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/startup-ideas"
            className="akka-btn bg-purple-600 px-6 py-3 rounded-lg hover:bg-purple-700"
          >
            Explore startup
          </Link>
          <a
            href="#submit-idea"
            className="akka-btn-outline border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black"
          >
            Submit Startup
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
