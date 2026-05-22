const CommunityMembersModal = ({ community, open, onClose }) => {
  if (!open || !community) return null

  const members = community.membersList ?? []

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="members-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl max-h-[85vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-white/10">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h2 id="members-modal-title" className="text-xl font-bold text-white">
                Community members
              </h2>
              <p className="mt-1 text-sm text-purple-300">{community.communityName}</p>
              <p className="mt-1 text-xs text-gray-500">{community.members}</p>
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
        </div>

        <ul className="overflow-y-auto p-4 sm:p-6 space-y-3">
          {members.map(({ name, designation }) => (
            <li
              key={`${name}-${designation}`}
              className="rounded-xl border border-white/10 bg-black/40 px-4 py-3"
            >
              <p className="font-semibold text-white text-sm">{name}</p>
              <p className="mt-0.5 text-xs text-gray-400">{designation}</p>
            </li>
          ))}
        </ul>

        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="akka-btn w-full bg-purple-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default CommunityMembersModal
