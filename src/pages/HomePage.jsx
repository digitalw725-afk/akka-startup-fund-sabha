import Hero from "../components/Hero"
import FeatureBar from "../components/FeatureBar"
import TwoColumnSection from "../components/TwoColumnSection"
import ExploreCardsSection from "../components/ExploreCardsSection"
import SubmitIdeaSection from "../components/SubmitIdeaSection"
import GrantsDiscoverSection from "../components/GrantsDiscoverSection"
import LearningResourcesSection from "../components/LearningResourcesSection"
import PreSeedFundingSection from "../components/PreSeedFundingSection"
import CommunitySection from "../components/CommunitySection"
import SuccessStoriesSection from "../components/SuccessStoriesSection"
import ContactSection from "../components/ContactSection"

const HomePage = () => {
  return (
    <>
      <Hero />
      <FeatureBar />
      <TwoColumnSection />
      <ExploreCardsSection />
      <SubmitIdeaSection />
      <GrantsDiscoverSection />
      <LearningResourcesSection />
      <PreSeedFundingSection />
      <CommunitySection />
      <SuccessStoriesSection />
      <ContactSection />
    </>
  )
}

export default HomePage
