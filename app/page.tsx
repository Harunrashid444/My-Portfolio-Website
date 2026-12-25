import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Experience } from '@/components/experience'
import { Education } from '@/components/education'
import { Skills } from '@/components/skills'
import { Certifications } from '@/components/certifications'
import { Projects } from '@/components/projects'
import { Research } from '@/components/research'
import { Resume } from '@/components/resume'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Experience />
        <Education />
        <Projects />
        <Skills />
        <Certifications />
        <Research />
        <Resume />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
