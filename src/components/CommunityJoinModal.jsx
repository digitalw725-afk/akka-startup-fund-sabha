import { useEffect, useState } from "react"
import { saveCommunityJoinRequest } from "../lib/communityRequests"
import { useAuth } from "../context/AuthContext"

const inputClass =
  "w-full px-4 py-3 rounded-lg bg-zinc-900 border border-zinc-700 text-white placeholder:text-gray-500 focus:border-purple-500 focus:outline-none"

const CommunityJoinModal = ({ community, open, onClose }) => {
  const { user } = useAuth()
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [organization, setOrganization] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (!open) return
    setFullName(user?.name ?? "")
    setEmail(user?.email ?? "")
    setOrganization("")
    setMessage("")
    setError("")
    setSent(false)
  }, [open, user, community?.id])

  if (!open || !community) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in name, email, and why you want to join.")
      return
    }
    saveCommunityJoinRequest({
      communityId: community.id,
      communityName: community.communityName,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      organization: organization.trim(),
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
      aria-labelledby="join-community-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h2 id="join-community-title" className="text-xl font-bold text-white">
                Request to join
              </h2>
              <p className="mt-1 text-sm text-purple-300">{community.communityName}</p>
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
                We will review your request for {community.communityName} and email you at{" "}
                {email}.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="akka-btn mt-5 bg-purple-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <p className="mt-4 text-sm text-gray-400">
                Submit this form and our admin team will review your request for this community.
              </p>
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                {error && (
                  <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}
                <div>
                  <label htmlFor="join-name" className="block text-sm font-medium text-gray-200 mb-1.5">
                    Full name
                  </label>
                  <input
                    id="join-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="join-email" className="block text-sm font-medium text-gray-200 mb-1.5">
                    Email
                  </label>
                  <input
                    id="join-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="join-org" className="block text-sm font-medium text-gray-200 mb-1.5">
                    College / company (optional)
                  </label>
                  <input
                    id="join-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. ABC University"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="join-message" className="block text-sm font-medium text-gray-200 mb-1.5">
                    Why do you want to join?
                  </label>
                  <textarea
                    id="join-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell the admin about your startup, stage, and fit..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="akka-btn flex-1 min-w-[140px] bg-purple-600 text-white py-3 rounded-lg text-sm font-medium hover:bg-purple-700"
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

export default CommunityJoinModal
