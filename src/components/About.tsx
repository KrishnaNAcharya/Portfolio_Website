import { useEffect, useRef, useMemo, useCallback, memo } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HoverEffect } from './ui/card-hover-effect'
import { ReactNode } from 'react'

gsap.registerPlugin(ScrollTrigger)

const About = memo(function About() {
  const headerRef = useRef<HTMLElement>(null)
  const sectionsRef = useRef<Array<HTMLElement | null>>([])

  // Memoize skill categories to prevent recreation on every render
  const skillCategories = useMemo((): Array<{ id: string; title: ReactNode; description: ReactNode; }> => [
    {
      id: "prog-lang",
      title: "Programming Languages",
      description: (
        <ul className='list-disc ml-5 space-y-1 columns-2'>
          <li>Java</li>
          <li>JavaScript</li>
          <li>TypeScript</li>
          <li>SQL</li>
          <li>Python</li>
          <li>C</li>
          <li>C++</li>
          <li>HTML</li>
          <li>CSS</li>
          <li>R</li>
        </ul>
      ) as ReactNode,
    },
    {
      id: "frameworks-libs",
      title: "Frameworks & Libraries",
      description: (
        <ul className='list-disc ml-5 space-y-1 columns-2'>
          <li>Spring Boot</li>
          <li>Angular</li>
          <li>Claude Agent SDK</li>
          <li>Google ADK</li>
          <li>Next.js</li>
          <li>React.js</li>
          <li>Node.js</li>
          <li>Express.js</li>
          <li>Tailwind CSS</li>
          <li>GSAP</li>
          <li>PyTorch</li>
          <li>TensorFlow</li>
        </ul>
      ) as ReactNode,
    },
    {
      id: "cloud-tools",
      title: "Cloud & Tools",
      description: (
        <ul className='list-disc ml-5 space-y-1 columns-2'>
          <li>AWS (ECS, RDS, S3)</li>
          <li>GCP (Cloud Run, AlloyDB)</li>
          <li>Docker</li>
          <li>Azure DevOps</li>
          <li>Datadog</li>
          <li>Braintrust</li>
          <li>Gradle</li>
          <li>Git</li>
          <li>Postman</li>
          <li>PostgreSQL</li>
          <li>Prisma ORM</li>
          <li>NeonDB</li>
          <li>Hugging Face</li>
          <li>Model Context Protocol</li>
          <li>Firebase</li>
          <li>Cloudinary</li>
          <li>Figma</li>
          <li>Vercel</li>
          <li>Render</li>
        </ul>
      ) as ReactNode,
    },
  ], [])

  // Memoize GSAP animation configurations
  const animationConfig = useMemo(() => ({
    header: {
      from: { y: 50, opacity: 0 },
      to: {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: null as HTMLElement | null,
          start: "top bottom",
          end: "top center",
          scrub: 1
        }
      }
    },
    sections: {
      from: { y: 50, opacity: 0 },
      to: {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: null as HTMLElement | null,
          start: "top bottom-=50",
          end: "top center+=100",
          scrub: 1
        }
      }
    }
  }), [])

  // Memoize ref callback functions
  const setSectionRef = useCallback((index: number) => (el: HTMLElement | null) => {
    sectionsRef.current[index] = el
  }, [])

  // Memoize animation setup
  const setupAnimations = useCallback(() => {
    // Header animation
    if (headerRef.current) {
      const headerConfig = { ...animationConfig.header.to }
      headerConfig.scrollTrigger.trigger = headerRef.current
      
      gsap.fromTo(headerRef.current, animationConfig.header.from, headerConfig)
    }

    // Text sections animation
    sectionsRef.current.forEach((section) => {
      if (section) {
        const sectionConfig = { ...animationConfig.sections.to }
        sectionConfig.scrollTrigger.trigger = section
        
        gsap.fromTo(section, animationConfig.sections.from, sectionConfig)
      }
    })
  }, [animationConfig])

  useEffect(() => {
    setupAnimations()
    
    // Cleanup function for ScrollTrigger
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [setupAnimations])

  return (
    <section 
      id="skills" 
      className="w-full pt-8 md:pt-12 pb-8 md:pb-12"
      aria-labelledby="skills-heading"
      role="region"
      data-name="skills"
    >
      <div className='max-w-[1440px] mx-auto p-4 md:p-10 flex flex-col w-full h-full'>
        <header ref={headerRef} className='pb-6 md:pb-8 text-center sm:text-left'>
          <h2 
            id="skills-heading"
            className='text-5xl sm:text-8xl font-bold inline border-b-4 border-emerald-500 text-white'
          >
            Skills
          </h2>
        </header>
        
        <section aria-label="Technical skills and expertise">
          <HoverEffect items={skillCategories} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 py-4" />
        </section>

        {/* Text Sections */}
        <article ref={setSectionRef(0)} className='text-justify px-2 md:px-0'>
          <h3 className='text-3xl font-semibold mt-8 md:mt-10 mb-4 md:mb-5 text-center sm:text-left'>Current Focus</h3>
          <p className='text-lg md:text-2xl text-white text-justify leading-relaxed'>
            I am currently learning System Design, keeping my Data Structures and Algorithms skills sharp, and exploring the fundamentals and applications of Large Language Models.
          </p>
        </article>


      </div>
    </section>
  )
})

About.displayName = 'About'

export default About
