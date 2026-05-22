/**
 * Founder-focused articles for the Blog. Each post has a unique slug for /blog/:slug.
 */
export const blogCategories = [
  { id: "all", label: "All topics" },
  { id: "fundraising", label: "Fundraising" },
  { id: "grants", label: "Grants" },
  { id: "product", label: "Product & MVP" },
  { id: "pitch", label: "Pitch & narrative" },
  { id: "growth", label: "Growth" },
]

export const allBlogPosts = [
  {
    slug: "first-check-pre-seed-readiness",
    title: "What investors look for before a first check",
    excerpt:
      "Signals that help angels and micro-VCs say yes faster — traction, clarity, and founder-market fit without buzzwords.",
    category: "fundraising",
    readTime: "6 min read",
    date: "May 12, 2026",
    sections: [
      {
        heading: "Why “idea stage” is not enough",
        body: "Most pre-seed conversations assume you can show something real: users, pilots, or a crisp hypothesis backed by interviews. Lead with what you learned, not only what you built.",
      },
      {
        heading: "Three artifacts that speed up diligence",
        body: "A one-page memo, a simple cap table draft, and a 12-month use-of-funds outline. They do not need to be perfect; they need to be honest and consistent with your deck.",
      },
      {
        heading: "How Akka Startup fits in",
        body: "Use our investor directory to see thesis fit, then submit your idea from the homepage so mentors can route you to the right intros when timing matches.",
      },
    ],
  },
  {
    slug: "grant-eligibility-student-founders",
    title: "Grant eligibility for student founders in India",
    excerpt:
      "Common eligibility patterns across government and campus-linked schemes — and how to prepare paperwork once instead of every application.",
    category: "grants",
    readTime: "8 min read",
    date: "May 8, 2026",
    sections: [
      {
        heading: "Institution and stage matter",
        body: "Many schemes expect an enrolled student, a faculty nod, or an incubation letter. Read the fine print once, then build a reusable “eligibility pack” PDF.",
      },
      {
        heading: "Budget vs reimbursement",
        body: "Some programs reimburse expenses; others give fixed grants. Model your runway under both structures so you do not over-commit to spend you cannot float.",
      },
      {
        heading: "Use the grants page filters",
        body: "Filter by Students on our grants page to shortlist programs, then cross-check deadlines on official portals before you apply.",
      },
    ],
  },
  {
    slug: "mvp-scope-two-week-sprint",
    title: "Scoping an MVP in a two-week sprint",
    excerpt:
      "Cut scope until it hurts, then cut again. A practical framework for solo founders and tiny teams shipping a credible demo.",
    category: "product",
    readTime: "5 min read",
    date: "May 2, 2026",
    sections: [
      {
        heading: "One job-to-be-done",
        body: "Write the single sentence: “When [user] needs [outcome], they use us instead of [alternative].” If you cannot finish it, your MVP is still too wide.",
      },
      {
        heading: "Fake doors and concierge tests",
        body: "Before heavy engineering, validate willingness to pay or to switch workflows. Manual fulfillment behind a simple UI often beats a polished empty product.",
      },
      {
        heading: "Ship, measure, narrate",
        body: "After launch, capture three metrics and one story per week. That rhythm feeds both product decisions and investor updates.",
      },
    ],
  },
  {
    slug: "pitch-deck-story-order",
    title: "The order of a pitch deck that keeps attention",
    excerpt:
      "Slide flow that mirrors how angels actually think: problem, insight, proof, ask — without burying the team slide.",
    category: "pitch",
    readTime: "7 min read",
    date: "Apr 26, 2026",
    sections: [
      {
        heading: "Open with tension, not logos",
        body: "Unless a brand is the product, lead with the pain and why now. Social proof can wait until after you have earned curiosity.",
      },
      {
        heading: "One insight per slide",
        body: "Dense slides train investors to skim. If a slide needs two minutes of voiceover, split it or move detail to an appendix.",
      },
      {
        heading: "Clear ask on the last slide",
        body: "State round size, runway goal, and use of funds in plain numbers. Ambiguity here slows every follow-up meeting.",
      },
    ],
  },
  {
    slug: "warm-intros-not-cold-spam",
    title: "Warm intros vs cold email: a respectful playbook",
    excerpt:
      "How to earn introductions from mentors and peer founders without burning social capital.",
    category: "fundraising",
    readTime: "5 min read",
    date: "Apr 18, 2026",
    sections: [
      {
        heading: "Make forwarding easy",
        body: "Send your connector a three-line forwardable blurb plus one link. Respect their time; they are staking reputation on you.",
      },
      {
        heading: "Follow up with signal",
        body: "After a meeting, share one concrete update when you ping again — a metric, a customer quote, or a decision you made from their advice.",
      },
    ],
  },
  {
    slug: "content-loops-for-b2b-saas",
    title: "Content loops for early B2B SaaS",
    excerpt:
      "Lightweight distribution when you cannot afford paid ads: templates, checklists, and founder-led teaching.",
    category: "growth",
    readTime: "6 min read",
    date: "Apr 10, 2026",
    sections: [
      {
        heading: "Teach the problem space",
        body: "Prospects search for how to fix workflows, not your brand name yet. Publish the guides you wish you had six months ago.",
      },
      {
        heading: "Repurpose one deep asset",
        body: "Turn a long post into a checklist, a short video, and three LinkedIn posts. Consistency beats viral hits at this stage.",
      },
    ],
  },
  {
    slug: "women-founder-programs-checklist",
    title: "A checklist before applying to women-founder programs",
    excerpt:
      "Alignment, cohort dates, and reporting requirements — questions to ask so you pick programs that match your runway reality.",
    category: "grants",
    readTime: "4 min read",
    date: "Apr 4, 2026",
    sections: [
      {
        heading: "Fit over prestige",
        body: "The right program offers mentors who understand your sector and stage, not just a famous logo.",
      },
      {
        heading: "Time cost",
        body: "Workshops and office hours are valuable but count them against building. Choose intensity you can sustain.",
      },
    ],
  },
  {
    slug: "metrics-slide-that-investors-trust",
    title: "Building a metrics slide investors trust",
    excerpt:
      "North-star vs vanity metrics, cohort language, and honest baselines for pre-revenue teams.",
    category: "pitch",
    readTime: "5 min read",
    date: "Mar 28, 2026",
    sections: [
      {
        heading: "Define the denominator",
        body: "Activation means nothing if you do not say who counts as signed up. Define events and time windows clearly.",
      },
      {
        heading: "Show the experiment",
        body: "Investors respect learning velocity. Pair numbers with what you tried, what failed, and what you changed.",
      },
    ],
  },
]

export function getPostBySlug(slug) {
  return allBlogPosts.find((p) => p.slug === slug)
}
