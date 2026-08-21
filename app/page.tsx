import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import AcademicTrajectory from '@/components/AcademicTrajectory'
import Competencies from '@/components/Competencies'
import ArchitectureViewer from '@/components/ArchitectureViewer'
import Projects from '@/components/Projects'
import ResearchTopics from '@/components/ResearchTopics'
import Startup from '@/components/Startup'
import Footer from '@/components/Footer'
import SectionReveal from '@/components/SectionReveal'
import ScrollProgress from '@/components/ScrollProgress'

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--txt)] transition-colors duration-200">
      <ScrollProgress />
      <Header />
      <main className="flex-1 flex flex-col">
        <Hero />
        
        <SectionReveal>
          <About />
        </SectionReveal>

        <SectionReveal>
          <AcademicTrajectory />
        </SectionReveal>

        <SectionReveal>
          <Competencies />
        </SectionReveal>

        <SectionReveal>
          <ArchitectureViewer />
        </SectionReveal>

        <SectionReveal>
          <Projects />
        </SectionReveal>

        <SectionReveal>
          <ResearchTopics />
        </SectionReveal>

        <SectionReveal>
          <Startup />
        </SectionReveal>
      </main>
      <Footer />
    </div>
  )
}
