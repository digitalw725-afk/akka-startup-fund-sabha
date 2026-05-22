import facultyImage1 from "../assets/images (2).jpg"
import facultyImage2 from "../assets/images.jpg"
import facultyImage3 from "../assets/learning-resources-photo.png"
import facultyImage4 from "../assets/images (4).jpg"
import facultyImage5 from "../assets/images (5).jpg"

export const communityThemeStyles = {
  purple: {
    button: "bg-purple-600 hover:bg-purple-700 text-white",
    badge: "bg-purple-100 text-purple-700",
  },
  orange: {
    button: "bg-orange-500 hover:bg-orange-600 text-white",
    badge: "bg-orange-100 text-orange-700",
  },
}

export const allCommunities = [
  {
    id: "student-startup-club",
    communityName: "Student Startup Club",
    facultyName: "Dr. Anjali Verma",
    designation: "Faculty Mentor — Entrepreneurship",
    description:
      "Join students building startups, attend pitch nights, and learn from peer founders on campus.",
    members: "240+ members",
    image: facultyImage1,
    imagePosition: "object-[30%_center]",
    theme: "purple",
    meetingCadence: "Pitch nights monthly; coworking hours every Wednesday 4–7pm.",
    location: "On-campus innovation lab + Akka Startup Discord channel.",
    whoFor: "Undergraduate and postgraduate students with a startup idea or early project.",
    requirements: [
      "Valid college email and student ID",
      "One-page idea note or link to prototype",
      "Commitment to attend at least two sessions per month",
    ],
    howToJoin: [
      "Click Join below and complete the intake form.",
      "Attend an orientation session with Dr. Verma’s team.",
      "Get added to the club roster and Slack/Discord.",
    ],
    membersList: [
      { name: "Dr. Anjali Verma", designation: "Faculty Mentor — Entrepreneurship" },
      { name: "Rohan Kapoor", designation: "Student President" },
      { name: "Sneha Patel", designation: "Events Lead" },
      { name: "Arjun Mehta", designation: "Pitch Night Coordinator" },
      { name: "Isha Gupta", designation: "Community Operations" },
    ],
  },
  {
    id: "founder-networking-hub",
    communityName: "Founder Networking Hub",
    facultyName: "Prof. Rajesh Kumar",
    designation: "Director — Innovation Cell",
    description:
      "Network with founders, alumni, and mentors. Share ideas and find co-founders for your venture.",
    members: "180+ members",
    image: facultyImage2,
    imagePosition: "object-[40%_center]",
    theme: "orange",
    meetingCadence: "Founder mixers bi-weekly; deep-dive circles monthly.",
    location: "Hybrid — Bangalore meetups + virtual roundtables.",
    whoFor: "Early-stage founders, aspiring founders, and alumni operators.",
    requirements: [
      "LinkedIn or brief founder bio",
      "Optional: deck or demo link for matching",
      "Willingness to do 1:1 intros for peers when relevant",
    ],
    howToJoin: [
      "Apply with your background and what you are building.",
      "Get matched to a peer group by sector/stage.",
      "Receive calendar invites and intro norms from the hub.",
    ],
    membersList: [
      { name: "Prof. Rajesh Kumar", designation: "Director — Innovation Cell" },
      { name: "Vikram Singh", designation: "Founder-in-Residence" },
      { name: "Neha Joshi", designation: "Alumni Mentor — SaaS" },
      { name: "David Chen", designation: "Angel Advisor" },
      { name: "Meera Krishnan", designation: "Community Manager" },
    ],
  },
  {
    id: "campus-incubation-circle",
    communityName: "Campus Incubation Circle",
    facultyName: "Dr. Meera Iyer",
    designation: "Head — Startup Incubator",
    description:
      "Access workshops, hackathons, and faculty guidance to turn student projects into real startups.",
    members: "320+ members",
    image: facultyImage3,
    imagePosition: "object-center",
    theme: "purple",
    meetingCadence: "Hackathons each semester; office hours weekly.",
    location: "Incubator space + partner campuses on rotation.",
    whoFor: "Teams in incubation or pre-incubation with faculty sponsor.",
    requirements: [
      "Incubator or IIC nomination where applicable",
      "Team charter and milestone plan",
      "IP and ethics checklist signed",
    ],
    howToJoin: [
      "Submit team roster through Akka Startup.",
      "Pitch at internal selection (recorded OK).",
      "Onboard to cohort Slack and milestone tracker.",
    ],
    membersList: [
      { name: "Dr. Meera Iyer", designation: "Head — Startup Incubator" },
      { name: "Karthik Nair", designation: "Incubation Program Lead" },
      { name: "Divya Reddy", designation: "Hackathon Coordinator" },
      { name: "Amit Shah", designation: "Mentor — Product" },
      { name: "Pooja Desai", designation: "Partnerships" },
    ],
  },
  {
    id: "women-founders-circle",
    communityName: "Women Founders Circle",
    facultyName: "Dr. Kavita Nair",
    designation: "Lead Mentor — Diversity Programs",
    description:
      "Safe space for women founders to share fundraising wins, challenges, and intros to SheCapital-style partners.",
    members: "95+ members",
    image: facultyImage4,
    imagePosition: "object-center",
    theme: "orange",
    meetingCadence: "Monthly circle + quarterly investor office hours.",
    location: "Virtual-first with optional Bengaluru meetups.",
    whoFor: "Women-identifying founders at any stage.",
    requirements: ["Short bio and startup one-liner", "Respect community confidentiality norms"],
    howToJoin: [
      "Request invite via Akka Community form.",
      "Attend a welcome call with a peer buddy.",
      "Access curated resource library and office-hour slots.",
    ],
    membersList: [
      { name: "Dr. Kavita Nair", designation: "Lead Mentor — Diversity Programs" },
      { name: "Ananya Iyer", designation: "Founder Peer Lead" },
      { name: "Lisa Thomas", designation: "Investor Relations" },
      { name: "Ritu Malhotra", designation: "Workshop Facilitator" },
      { name: "Emily Zhao", designation: "Program Coordinator" },
    ],
  },
  {
    id: "research-to-product-lab",
    communityName: "Research-to-Product Lab",
    facultyName: "Prof. Arjun Desai",
    designation: "PI — Technology Transfer",
    description:
      "For PhDs and labs spinning out IP: translate publications into venture narratives and grant stacks.",
    members: "60+ members",
    image: facultyImage5,
    imagePosition: "object-center",
    theme: "purple",
    meetingCadence: "Fortnightly clinics; TTO walkthroughs once a quarter.",
    location: "Partner institutes + Zoom.",
    whoFor: "Researchers and post-docs exploring spinouts.",
    requirements: ["Summary of IP position", "TRL / maturity self-assessment"],
    howToJoin: [
      "Upload tech summary via Akka.",
      "Book 30-min triage with Prof. Desai’s office.",
      "Join lab cohort if accepted.",
    ],
    membersList: [
      { name: "Prof. Arjun Desai", designation: "PI — Technology Transfer" },
      { name: "Dr. Sanjay Pillai", designation: "TTO Advisor" },
      { name: "Nisha Rao", designation: "PhD Cohort Lead" },
      { name: "Tom Berger", designation: "Industry Mentor — Deep Tech" },
      { name: "Helen Wu", designation: "Grant Stack Specialist" },
    ],
  },
]
