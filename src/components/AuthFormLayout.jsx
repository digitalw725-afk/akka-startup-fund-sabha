import { Link } from "react-router-dom"

const inputClass =
  "w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"

const AuthFormLayout = ({ title, subtitle, children, footer }) => (
  <section className="px-4 sm:px-8 py-16 pb-24 min-h-[70vh] flex items-center justify-center">
    <div className="w-full max-w-md">
      <div className="rounded-3xl border border-white/15 bg-black/50 backdrop-blur-md p-8 shadow-xl">
        <Link to="/" className="text-purple-400 text-sm font-medium hover:text-purple-300">
          ← Akka Startup
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-white">{title}</h1>
        {subtitle && <p className="mt-2 text-gray-400 text-sm">{subtitle}</p>}
        <div className="mt-8">{children}</div>
        {footer && <div className="mt-6 text-center text-sm text-gray-400">{footer}</div>}
      </div>
    </div>
  </section>
)

export { inputClass }
export default AuthFormLayout
