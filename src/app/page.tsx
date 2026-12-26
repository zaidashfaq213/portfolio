import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import About from '@/components/About'
import { FeaturedProjects } from '@/components/Projects'
import Testimonials from '@/components/Testimonials'
import { CtaBand, Process } from '@/components/PageBlocks'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedProjects />
      <About />
      <Process />
      <Testimonials />
      <CtaBand next={{ label: 'About me', href: '/about' }} />
    </>
  )
}
