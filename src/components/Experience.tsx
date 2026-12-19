import { useEffect, useRef, memo, useMemo, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HoverEffect } from './ui/card-hover-effect'
import { ExperienceItem } from '@/lib/types'
import { ReactNode } from 'react'

gsap.registerPlugin(ScrollTrigger)

const Experience = memo(function Experience() {
  const headerRef = useRef<HTMLElement>(null)
  const scrollTriggerRef = useRef<gsap.core.Tween | null>(null)

  // Memoize static data to prevent unnecessary re-computation
  const experiencesData = useMemo((): ExperienceItem[] => [
    {
      id: 3,
      title: "Associate Software Engineer",
      company: "Thomson Reuters",
      location: "",
      period: "January 2027 - Present",
      description: [
        "Working as an Associate Software Engineer at Thomson Reuters, building on experience delivering AI-assisted data-mapping systems."
      ],
      technologies: []
    },
    {
      id: 1,
      title: "Integrations Intern",
      company: "Thomson Reuters",
      location: "",
      period: "05 January 2026 - 05 January 2027",
      description: [
        "Co-built OneSource OneConnect’s AI mapping platform end to end using a Python LLM agent service, Java 25/Spring Boot REST API, and Next.js portal. Re-architected agents for horizontal scaling with PostgreSQL-backed state, versioned migrations, SKIP LOCKED job leasing, health probes, and graceful shutdown.",
        "Built the CoCounsel AI Agent for OneSource Reconciliation to automate end-to-end workflows, root-cause analysis, and report generation. Designed production guardrails with an MCP server that excludes write/approve operations, server-side rule enforcement, immutable versioned rules, idempotent commits, and human approval.",
        "Profiled validation and traced 21–56-second latency to reloading a ~3.5 MB XSD schema per call, versus ~1 second to check 300 rules. Benchmarked single-call LLMs against multi-step agents; the single call was 3× faster with higher recall, informing architecture decisions.",
        "Designed tenant-scoped RBAC and provisioning by reverse-engineering a 15+ service C#/.NET and Java identity platform spanning OAuth2 M2M, RSA-signed JWT webhooks, and Azure Service Bus. Caught four design defects before build, including a service-account leak, incorrect status mapping, and missed account switching."
      ],
      technologies: [
        "Python",
        "Java 25",
        "Spring Boot",
        "Next.js",
        "PostgreSQL",
        "MCP",
        "C#/.NET",
        "OAuth2 M2M",
        "RSA-signed JWTs",
        "Azure Service Bus"
      ]
    },
    {
      id: 2,
      title: "Software Developer Intern",
      company: "Inspirante Technologies Private Limited",
      location: "Remote, India",
      period: "31 May 2025 - 30 November 2025",
      certificateUrl: "https://drive.google.com/file/d/1-aUewJoKWJy-pUSDaUnKP6D7gRgEMSQ0/view?usp=sharing",
      description: [
        "Developed an enterprise-grade College ERP system for academic workflows including attendance, enrollment, assessments, and multi-role dashboards using Next.js 15, TypeScript, PostgreSQL, and Prisma ORM, while mentoring junior developers.",
        "Implemented scalable RESTful APIs with modular routing, JWT-based RBAC, and CSV import/export pipelines, ensuring robust validation across student, teacher, and admin workflows.",
        "Designed a normalized relational schema with 40+ entities and 20+ tables supporting electives, multi-attempt assessments, and semester-wise offerings with department-based restrictions.",
        "Optimized performance and cost with Prisma connection pooling, filtered queries, and selective data inclusion, enabling seamless usage for 10,000+ users.",
        "Developed responsive, accessible dashboards with the Next.js App Router and React Server Components, implementing server-side rendering for 15+ pages with optimized data-fetching patterns."
      ],
      technologies: [
        "Next.js 15",
        "TypeScript",
        "PostgreSQL",
        "Prisma ORM",
        "REST APIs",
        "JWT-based RBAC"
      ]
    }
  ], [])

  // Memoize skill rendering function
  const renderSkills = useCallback((skills: string[]) => {
    if (!skills || skills.length === 0) return null
    
    return (
      <div className="mt-4">
        <strong className="text-zinc-300 text-xs font-semibold">Tech Stack:</strong>
        <div className="flex flex-wrap gap-1 mt-1">
          {skills.map((skill, index) => (
            <span key={index} className="px-2 py-0.5 bg-emerald-700/30 text-emerald-400 rounded-full text-xs">
              {skill}
            </span>
          ))}
        </div>
      </div>
    )
  }, [])

  // Memoize transformed experiences to prevent recreation on every render
  const transformedExperiences = useMemo(() => 
    experiencesData.map(exp => ({
      id: exp.id,
      title: (
        <div>
          <div className="text-2xl md:text-3xl font-bold">{exp.company}</div>
          <div className="text-base font-medium text-emerald-400">{exp.title}</div>
        </div>
      ) as ReactNode,
      description: (
        <>
          {exp.period && <p className="text-sm text-emerald-400 mb-2">{exp.period}</p>}
          {exp.location && <p className="text-sm text-zinc-400 mb-2">{exp.location}</p>}
          {exp.description && exp.description.length > 0 && (
            <ul className="list-disc pl-5 space-y-2">
              {exp.description.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
          {renderSkills(exp.technologies)}
          {/* Buttons container: desktop (hidden on mobile) */}
          {(exp.companyUrl || exp.certificateUrl) && (
            <div className={`hidden md:flex items-center mt-4 ${exp.companyUrl && exp.certificateUrl ? 'justify-between' : 'justify-end'}`}>
              {exp.companyUrl && (
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm border border-emerald-500 hover:bg-emerald-500/20 rounded-md duration-200 text-emerald-400 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                >
                  View Website
                </a>
              )}
              {exp.certificateUrl && (
                <a
                  href={exp.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm border border-emerald-500 hover:bg-emerald-500/20 rounded-md duration-200 text-emerald-400 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                >
                  View Certificate
                </a>
              )}
            </div>
          )}
          {/* Buttons container: mobile visible */}
          {(exp.companyUrl || exp.certificateUrl) && (
            <div className="flex flex-col md:hidden gap-2 mt-3">
              {exp.companyUrl && (
                <a
                  href={exp.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm border border-emerald-500 hover:bg-emerald-500/20 rounded-md duration-200 text-emerald-400 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-900 text-center"
                >
                  View Website
                </a>
              )}
              {exp.certificateUrl && (
                <a
                  href={exp.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm border border-emerald-500 hover:bg-emerald-500/20 rounded-md duration-200 text-emerald-400 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-900 text-center"
                >
                  View Certificate
                </a>
              )}
            </div>
          )}
        </>
      ) as ReactNode,
    })), 
    [experiencesData, renderSkills]
  )

  // Memoize animation configuration
  const animationConfig = useMemo(() => ({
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
  }), [])

  useEffect(() => {
    if (!headerRef.current) return

    const element = headerRef.current
    const config = { ...animationConfig.to }
    config.scrollTrigger.trigger = element

    scrollTriggerRef.current = gsap.fromTo(element, animationConfig.from, config)

    // Cleanup function to prevent memory leaks
    return () => {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill()
        scrollTriggerRef.current = null
      }
    }
  }, [animationConfig])

  return (
    <section 
      id="experience" 
      className="w-full pt-8 md:pt-12 pb-8 md:pb-12"
      aria-labelledby="experience-heading"
      role="region"
      data-name="experience"
    >
      <div className='max-w-[1440px] mx-auto p-4 md:p-10 flex flex-col w-full h-full px-4 md:px-10'>
        <header ref={headerRef} className='pb-6 md:pb-8 text-center sm:text-left'>
          <h2
            id="experience-heading"
            className="text-5xl sm:text-8xl font-bold inline border-b-4 border-emerald-500 text-white"
            style={{ lineHeight: 1.1 }}
          >
            Experience
          </h2>
        </header>
        
        <main aria-label="Professional work experience and accomplishments">
          <HoverEffect 
            items={transformedExperiences} 
            className="grid grid-cols-1 gap-6 md:gap-8 py-4" 
          />
        </main>
      </div>
    </section>
  )
})

Experience.displayName = 'Experience'

export default Experience
