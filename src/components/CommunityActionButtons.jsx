import { useState } from "react"
import { Link } from "react-router-dom"
import CommunityJoinModal from "./CommunityJoinModal"
import CommunityMembersModal from "./CommunityMembersModal"
import { communityThemeStyles } from "../data/communitiesCatalog"

const CommunityActionButtons = ({ community, compact = false }) => {
  const [joinOpen, setJoinOpen] = useState(false)
  const [membersOpen, setMembersOpen] = useState(false)
  const ts = communityThemeStyles[community.theme]

  if (compact) {
    return (
      <>
        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setJoinOpen(true)}
            className={`akka-btn w-full text-center text-sm font-medium px-4 py-2.5 rounded-lg ${ts.button}`}
          >
            Request to join
          </button>
          <button
            type="button"
            onClick={() => setMembersOpen(true)}
            className="akka-btn-outline w-full text-center text-sm font-medium px-4 py-2.5 rounded-lg border border-gray-300 text-gray-800 hover:bg-gray-50"
          >
            View members
          </button>
          <Link
            to={`/community#${community.id}`}
            className="text-center text-xs text-purple-600 hover:text-purple-800 font-medium"
          >
            Full community details →
          </Link>
        </div>
        <CommunityJoinModal community={community} open={joinOpen} onClose={() => setJoinOpen(false)} />
        <CommunityMembersModal
          community={community}
          open={membersOpen}
          onClose={() => setMembersOpen(false)}
        />
      </>
    )
  }

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setJoinOpen(true)}
          className={`akka-btn px-6 py-3 rounded-lg text-sm font-medium ${ts.button}`}
        >
          Request to join
        </button>
        <button
          type="button"
          onClick={() => setMembersOpen(true)}
          className="akka-btn-outline px-6 py-3 rounded-lg text-sm font-medium border border-white/25 text-white hover:bg-white/10"
        >
          View all members
        </button>
        <Link
          to="/contact"
          className="px-6 py-3 rounded-lg text-sm font-medium border border-white/25 hover:bg-white/10 text-white"
        >
          Contact for this community
        </Link>
      </div>
      <CommunityJoinModal community={community} open={joinOpen} onClose={() => setJoinOpen(false)} />
      <CommunityMembersModal
        community={community}
        open={membersOpen}
        onClose={() => setMembersOpen(false)}
      />
    </>
  )
}

export default CommunityActionButtons
