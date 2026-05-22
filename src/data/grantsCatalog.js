/** Grants surfaced through Akka Startup Fund Sabha — government, private & curated programs */

export const grantFilters = [
  { id: "government", label: "Government" },
  { id: "women", label: "Women Founder" },
  { id: "students", label: "Students" },
  { id: "ai", label: "AI" },
  { id: "rural", label: "Rural" },
  { id: "akka", label: "Akka Startup" },
]

export const allGrants = [
  {
    id: "startup-india-seed",
    categories: ["government"],
    badge: "Government Grant",
    title: "Startup India Seed Fund",
    description:
      "Funding support for early-stage startups and MVP development through government-backed seed programs.",
    amount: "₹5L – ₹50L",
    eligibility: "Indian Startups",
    buttonText: "Apply Now",
    theme: "purple",
  },
  {
    id: "msme-innovation",
    categories: ["government"],
    badge: "Innovation Grant",
    title: "MSME Innovation Grant",
    description:
      "Financial support for manufacturing and innovation startups building scalable products and processes.",
    amount: "Up to ₹15L",
    eligibility: "Manufacturing Startups",
    buttonText: "Explore Grant",
    theme: "orange",
  },
  {
    id: "women-entrepreneurship",
    categories: ["women"],
    badge: "Women Founder",
    title: "Women Entrepreneurship Program",
    description:
      "Special grants and mentorship for women-led startups across technology, retail, and social impact.",
    amount: "Up to ₹10L",
    eligibility: "Women Founders",
    buttonText: "Learn More",
    theme: "purple",
  },
  {
    id: "stand-up-india",
    categories: ["women", "rural"],
    badge: "Women Founder",
    title: "Stand-Up India Scheme",
    description:
      "Bank-linked financing for women and SC/ST entrepreneurs setting up greenfield enterprises.",
    amount: "₹10L – ₹1Cr",
    eligibility: "Women & SC/ST Founders",
    buttonText: "Apply Now",
    theme: "orange",
  },
  {
    id: "student-innovation",
    categories: ["students"],
    badge: "Student Grant",
    title: "National Student Startup Policy Grant",
    description:
      "Campus-linked funding for student founders building prototypes and early-stage ventures.",
    amount: "Up to ₹5L",
    eligibility: "Student Founders",
    buttonText: "Apply Now",
    theme: "purple",
  },
  {
    id: "college-innovation-cell",
    categories: ["students"],
    badge: "Student Grant",
    title: "Institution Innovation Council Fund",
    description:
      "University and college grants for student teams participating in innovation challenges and hackathons.",
    amount: "₹2L – ₹8L",
    eligibility: "College Students",
    buttonText: "Explore Grant",
    theme: "orange",
  },
  {
    id: "ai-mission",
    categories: ["ai"],
    badge: "AI Grant",
    title: "IndiaAI Innovation Mission",
    description:
      "Support for AI startups building models, datasets, and applied solutions in healthcare, agriculture, and governance.",
    amount: "Up to ₹20L",
    eligibility: "AI & Deep Tech Startups",
    buttonText: "Apply Now",
    theme: "purple",
  },
  {
    id: "nasscom-ai",
    categories: ["ai"],
    badge: "AI Grant",
    title: "NASSCOM AI Startup Accelerator Grant",
    description:
      "Mentorship and grant funding for AI product startups with validated use cases and pilot customers.",
    amount: "₹5L – ₹25L",
    eligibility: "Early-Stage AI Startups",
    buttonText: "Learn More",
    theme: "orange",
  },
  {
    id: "rural-entrepreneurship",
    categories: ["rural"],
    badge: "Rural Grant",
    title: "Rural Entrepreneurship Development Fund",
    description:
      "Grants for startups solving rural livelihood, agriculture, and local supply chain challenges.",
    amount: "Up to ₹12L",
    eligibility: "Rural & Tier-3 Founders",
    buttonText: "Apply Now",
    theme: "purple",
  },
  {
    id: "krishi-startup",
    categories: ["rural", "government"],
    badge: "Rural Grant",
    title: "Agri-Startup India Grant",
    description:
      "Government-backed funding for agri-tech startups improving farmer income and supply chain efficiency.",
    amount: "₹5L – ₹30L",
    eligibility: "Agri-Tech Startups",
    buttonText: "Explore Grant",
    theme: "orange",
  },
  {
    id: "akka-discovery",
    categories: ["akka", "government"],
    badge: "Akka Startup",
    title: "Akka Discovery Grant",
    description:
      "Curated by Akka Startup Fund Sabha for teams with a validated problem statement and early prototype. Covers pilot costs and mentor hours.",
    amount: "Up to ₹3L",
    eligibility: "Startups on Akka platform (reviewed)",
    buttonText: "Apply via Akka",
    theme: "purple",
  },
  {
    id: "akka-women-cohort",
    categories: ["akka", "women"],
    badge: "Akka Startup",
    title: "Akka Women Founders Cohort Fund",
    description:
      "Cohort-based grant plus office hours with partner investors. Run twice a year for women-led teams in tech and social enterprise.",
    amount: "₹4L – ₹12L",
    eligibility: "Women founders (Akka cohort)",
    buttonText: "Join waitlist",
    theme: "orange",
  },
  {
    id: "akka-campus-prize",
    categories: ["akka", "students"],
    badge: "Akka Startup",
    title: "Akka Campus Innovation Prize",
    description:
      "Prize money and fast-track intros to incubators for winning student teams from partner colleges using Akka Startup.",
    amount: "₹1L – ₹5L",
    eligibility: "Student teams (partner campuses)",
    buttonText: "Register team",
    theme: "purple",
  },
  {
    id: "digital-india",
    categories: ["government", "ai"],
    badge: "Government Grant",
    title: "Digital India BHASHINI & DPIIT Innovation",
    description:
      "Support for startups building on India Stack, language AI, and digital public infrastructure for scale.",
    amount: "Varies by call",
    eligibility: "DPIIT-registered startups",
    buttonText: "View calls",
    theme: "orange",
  },
  {
    id: "credit-guarantee",
    categories: ["government"],
    badge: "Government Grant",
    title: "Credit Guarantee Fund for Startups (CGFS)",
    description:
      "Credit guarantee to help startups borrow for working capital and expansion with reduced collateral burden.",
    amount: "Linked to loan",
    eligibility: "Eligible startups per scheme norms",
    buttonText: "Learn More",
    theme: "purple",
  },
]

/** Shown on homepage only — students & Akka programs (no government / rural / women filters) */
export const homeFeaturedGrantIds = [
  "student-innovation",
  "akka-campus-prize",
  "akka-discovery",
]

export function getGrantById(id) {
  return allGrants.find((g) => g.id === id)
}

export function getHomeFeaturedGrants() {
  return homeFeaturedGrantIds
    .map((id) => getGrantById(id))
    .filter(Boolean)
}

export const themeStyles = {
  purple: {
    badge: "bg-purple-100 text-purple-700",
    button: "bg-purple-600 hover:bg-purple-700 text-white",
  },
  orange: {
    badge: "bg-orange-100 text-orange-700",
    button: "bg-orange-500 hover:bg-orange-600 text-white",
  },
}
