import { useEffect, useState } from "react"
import { saveInvestorContactRequest } from "../lib/investorContactRequests"
import { useAuth } from "../context/AuthContext"
import { investorThemeStyles } from "../data/investorsCatalog"

const inputClass =
  "w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"

const InvestorContactModal = ({ investor, open, onClose }) => {
  const { user } = useAuth()
  const [founderName, setFounderName] = useState("")
  const [email, setEmail] = useState("")
  const [startupName, setStartupName] = useState("")
  const [fundingAsk, setFundingAsk] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!open) return
    setFounderName(user?.name ?? "")
    setEmail(user?.email ?? "")
    setStartupName("")
    setFundingAsk("")
    setMessage("")
    setError("")
    setSent(false)
  }, [open, user, investor?.id])

  if (!open || !investor) return null

  const ts = investorThemeStyles[investor.theme]

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")
    if (!founderName.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in name, email, and your message.")
      return
    }
    saveInvestorContactRequest({
      investorId: investor.id,
      investorName: investor.name,
      investorTag: investor.tag,
      founderName: founderName.trim(),
      email: email.trim().toLowerCase(),
      startupName: startupName.trim(),
      fundingAsk: fundingAsk.trim(),
      message: message.trim(),
      userId: user?.id ?? null,
    })
    setSent(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="investor-contact-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h2 id="investor-contact-title" className="text-xl font-bold text-white">
                Contact for invest
              </h2>
              <p className="mt-1 text-sm text-orange-300">{investor.name}</p>
              <p className="text-xs text-gray-500">{investor.tag} · {investor.cheque}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-400 hover:text-white text-2xl leading-none"
              aria-label="Close"
            >
              ×
            </button>
          </div>

          {sent ? (
            <div className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 p-5 text-center">
              <p className="text-green-200 font-medium">Request sent to Akka admin</p>
              <p className="mt-2 text-sm text-gray-400">
                We will review your intro request for {investor.name} and contact you at {email}.
              </p>
              <button
                type="button"
                onClick={onClose}
                className={`akka-btn mt-5 px-6 py-2.5 rounded-lg text-sm font-medium ${ts.btn}`}
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <p className="mt-4 text-sm text-gray-400">
                Tell Akka Startup why you want to connect with this investor. Our team will route
                your request to the right partner.
              </p>
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                {error && (
                  <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}
                <div>
                  <label htmlFor="inv-name" className="block text-sm font-medium text-gray-200 mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="inv-name"
                    required
                    value={founderName}
                    onChange={(e) => setFounderName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="inv-email" className="block text-sm font-medium text-gray-200 mb-1.5">
                    Email *
                  </label>
                  <input
                    id="inv-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="inv-startup" className="block text-sm font-medium text-gray-200 mb-1.5">
                    Startup name
                  </label>
                  <input
                    id="inv-startup"
                    value={startupName}
                    onChange={(e) => setStartupName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="inv-ask" className="block text-sm font-medium text-gray-200 mb-1.5">
                    Funding ask (amount / round)
                  </label>
                  <input
                    id="inv-ask"
                    value={fundingAsk}
                    onChange={(e) => setFundingAsk(e.target.value)}
                    placeholder="e.g. ₹50L pre-seed"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="inv-message" className="block text-sm font-medium text-gray-200 mb-1.5">
                    Message for investor intro *
                  </label>
                  <textarea
                    id="inv-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Traction, sector fit, deck link, and why this investor..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className={`akka-btn flex-1 min-w-[140px] py-3 rounded-lg text-sm font-medium ${ts.btn}`}
                  >
                    Send to admin
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="akka-btn-outline px-5 py-3 rounded-lg text-sm font-medium border border-white/25 text-white hover:bg-white/10"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default InvestorContactModal
