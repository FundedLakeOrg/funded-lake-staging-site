import React from 'react'
import MapSection from './components/MapSection'
import ComparisonTable from './components/ComparisonTable'
import TradingSection from './components/TradingSection'
import CertificateMarqueeSlider from './components/CertificateMarqueeSlider'
import TraderWorld from './components/TraderWorld'
import SuccessStory from './components/SuccessStory'
import TrustPilotMarquee from './components/TrustPilotMarquee'
import Seo from "../../components/Seo";
import HomepageExperience from "./components/HomepageExperience";


function Home() {
  return (
    <div className='overflow-hidden'>
      <Seo title="FUNDEDLAKE | Trading Challenges and Instant Funding" description="Explore FundedLake trading challenges, two step and one step evaluations, instant funding options, account sizes and trading rules." path="/" />
      <HomepageExperience />
      <div className="flx-lower">
      <MapSection />
      <ComparisonTable />
      <TradingSection />
      <SuccessStory />
      <CertificateMarqueeSlider />
      <TraderWorld />
      <TrustPilotMarquee />
      </div>
      
    </div>
  )
}

export default Home