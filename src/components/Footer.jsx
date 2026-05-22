import { Link } from "react-router-dom"

const footerLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Startup Ideas", path: "/startup-ideas" },
  { label: "Grants", path: "/grants" },
  { label: "Investors", path: "/investors" },
  { label: "Community", path: "/community" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
]

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black/60 backdrop-blur-md text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="text-2xl font-bold text-purple-500 hover:text-purple-400">
              Akka Startup
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400 max-w-xs">
              Discover startup grants, pre-seed funding, investors, and resources to
              grow your idea into a successful company.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link to={path} className="hover:text-purple-400">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">For Founders</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/#submit-idea" className="hover:text-purple-400">
                  Submit Startup Idea
                </a>
              </li>
              <li>
                <Link to="/grants" className="hover:text-purple-400">
                  Find Grants
                </Link>
              </li>
              <li>
                <Link to="/investors" className="hover:text-purple-400">
                  Meet Investors
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-purple-400">
                  Join a community
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-purple-400">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-purple-400">
                  Founder Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>hello@akkastartup.com</li>
              <li>+91 98765 43210</li>
              <li>Bangalore, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div className="text-center sm:text-left">
            <p>© {new Date().getFullYear()} Akka Startup Fund Sabha. All rights reserved.</p>
            <p className="mt-1 text-gray-400">
              Website made by{" "}
              <span className="text-purple-400 font-medium">Kumkum Jangid</span>
            </p>
          </div>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-purple-400">
              Privacy
            </Link>
            <Link to="/about" className="hover:text-purple-400">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
