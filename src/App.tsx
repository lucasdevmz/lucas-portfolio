import AffiliatePackSalesPage from './templates/affiliatePackSalesPage/AffiliatePackSalesPage';
import Header from './components/Header'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import ContactSection from './sections/ContactSection'
import Footer from './components/Footer'

function App() {
  if (window.location.pathname.replace(/\/+$/, '') === '/pack-afiliados-produtores') {
    return <AffiliatePackSalesPage />
  }

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
