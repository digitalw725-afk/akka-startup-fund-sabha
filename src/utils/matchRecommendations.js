import { allGrants } from "../data/grantsCatalog"
import { allInvestors } from "../data/investorsCatalog"
import { allPreSeedPrograms } from "../data/preSeedPrograms"

const categoryGrantMap = {
  fintech: ["startup-india-seed", "akka-discovery", "credit-guarantee", "digital-india"],
  healthtech: ["startup-india-seed", "akka-discovery", "msme-innovation", "ai-mission"],
  edtech: ["student-innovation", "college-innovation-cell", "akka-campus-prize", "akka-discovery"],
  saas: ["startup-india-seed", "akka-discovery", "nasscom-ai", "digital-india"],
  other: ["akka-discovery", "startup-india-seed", "msme-innovation"],
}

const categoryInvestorMap = {
  fintech: ["akka-angels", "south-early", "monsoon-micro", "horizon-preseed"],
  healthtech: ["akka-angels", "south-early", "harvest-seed", "first-cheque-angels"],
  edtech: ["campus-angels", "spark-accel-fund", "akka-bridge", "first-cheque-angels"],
  saas: ["akka-angels", "south-early", "bytebridge-angels", "neo-syndicate"],
  other: ["akka-angels", "first-cheque-angels", "akka-bridge", "horizon-preseed"],
}

const categoryPreSeedMap = {
  fintech: ["akka-pre-seed-bridge", "founder-friendly-safe"],
  healthtech: ["akka-pre-seed-bridge", "akka-accelerator-preseed"],
  edtech: ["campus-pre-seed", "akka-pre-seed-bridge"],
  saas: ["akka-pre-seed-bridge", "founder-friendly-safe", "akka-accelerator-preseed"],
  other: ["akka-pre-seed-bridge", "founder-friendly-safe"],
}

const stageExtraGrants = {
  idea: ["akka-discovery"],
  mvp: ["startup-india-seed", "msme-innovation"],
  revenue: ["credit-guarantee", "digital-india"],
}

const stageExtraInvestors = {
  idea: ["campus-angels", "first-cheque-angels"],
  mvp: ["akka-angels", "horizon-preseed"],
  revenue: ["south-early", "monsoon-micro"],
}

function uniqueIds(ids) {
  return [...new Set(ids)]
}

function pickByIds(catalog, ids) {
  const set = new Set(ids)
  return catalog.filter((item) => set.has(item.id))
}

export function buildRecommendations({ category, stage }) {
  const cat = category || "other"
  const st = stage || "idea"

  const grantIds = uniqueIds([
    ...(categoryGrantMap[cat] || categoryGrantMap.other),
    ...(stageExtraGrants[st] || []),
    "akka-discovery",
  ]).slice(0, 5)

  const investorIds = uniqueIds([
    ...(categoryInvestorMap[cat] || categoryInvestorMap.other),
    ...(stageExtraInvestors[st] || []),
    "akka-angels",
  ]).slice(0, 4)

  const preSeedIds = uniqueIds([
    ...(categoryPreSeedMap[cat] || categoryPreSeedMap.other),
  ]).slice(0, 3)

  return {
    grants: pickByIds(allGrants, grantIds),
    investors: pickByIds(allInvestors, investorIds),
    preSeed: pickByIds(allPreSeedPrograms, preSeedIds),
    summary: `Based on your ${cat} startup at ${st} stage, Akka Startup matched government and partner grants, pre-seed programs, and investors aligned with your profile.`,
    reviewedAt: new Date().toISOString(),
  }
}

export const REVIEW_MS_UNDER = 2500
export const REVIEW_MS_COMPLETE = 7000
