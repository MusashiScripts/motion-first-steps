import { useRef } from 'react'
import { AnimatedText } from '../course/AnimatedText'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'

export function SvgFeatures() {
  const gridRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start']
  })

  const firstPL = useTransform(scrollYProgress, [0, 0.4], [0, 1])
  const lastPL = useTransform(scrollYProgress, [0.4, 0.6], [0, 1])

  const firstPathLength = useSpring(firstPL, {
    stiffness: 200,
    damping: 13,
  })

  const lastPathLength = useSpring(lastPL, {
    stiffness: 200,
    damping: 13,
  })

  return (
    <section id='svg-animations' className="min-h-screen w-full flex flex-col items-center gap-10 bg-neutral-900">

      <div className="mx-auto flex flex-col gap-10 max-w-4xl">
        <AnimatedText text='Svgs Animations' className='text-neutral-200 text-center font-bold text-5xl' />
      </div>

      <div ref={gridRef} className='max-w-6xl w-full grid  grid-cols-1 md:grid-cols-3 lg:grid-5 gap-10 px-5 place-items-center'>

        {/* Heart */}
        <div className=' p-5 rounded w-fit '>
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart-icon lucide-heart"><motion.path style={{ pathLength: firstPathLength }} d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /></svg>
        </div>

        {/* Settings */}
        <div className=' p-5 rounded w-fit ' >
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings-icon lucide-settings"><motion.path style={{ pathLength: firstPathLength }} d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><motion.circle style={{ pathLength: lastPathLength }} cx="12" cy="12" r="3" /></svg>
        </div>

        {/* Mail */}
        <div className=' p-5 rounded w-fit ' >
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail-icon lucide-mail"><motion.path style={{ pathLength: lastPathLength }} d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><motion.rect style={{ pathLength: firstPathLength }} x="2" y="4" width="20" height="16" rx="2" /></svg>
        </div>

        {/* Bone */}
        <div className=' p-5 rounded w-fit ' >
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bone-icon lucide-bone"><motion.path style={{ pathLength: firstPathLength }} d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" /></svg>
        </div>

        {/* Banana */}
        <div className=' p-5 rounded w-fit ' >
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-banana-icon lucide-banana"><motion.path style={{ pathLength: lastPathLength }} d="M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5" /><motion.path style={{ pathLength: firstPathLength }} d="M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11Z" /></svg>
        </div>

        {/* Bell */}
        <div className=' p-5 rounded w-fit ' >
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell-icon lucide-bell"><motion.path style={{ pathLength: lastPathLength }} d="M10.268 21a2 2 0 0 0 3.464 0" /><motion.path style={{ pathLength: firstPathLength }} d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></svg>
        </div>

        {/* Fan */}
        <div className=' p-5 rounded w-fit ' >
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-fan-icon lucide-fan"><motion.path style={{ pathLength: lastPathLength }} d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z" /><motion.path style={{ pathLength: firstPathLength }} d="M12 12v.01" /></svg>
        </div>

        {/* Robot */}
        <div className=' p-5 rounded w-fit ' >
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bot-icon lucide-bot"><motion.path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><motion.path d="M2 14h2" /><motion.path d="M20 14h2" /><motion.path d="M15 13v2" /><motion.path d="M9 13v2" /></svg>
        </div>

        <div className=' p-5 rounded w-fit ' >
          {/* Ham */}
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ham-icon lucide-ham"><motion.path d="M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856" /><motion.path d="M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288" /><motion.path d="M16.565 10.435 18.6 8.4a2.501 2.501 0 1 0 1.65-4.65 2.5 2.5 0 1 0-4.66 1.66l-2.024 2.025" /><motion.path d="m8.5 16.5-1-1" /></svg>
        </div>

        <div className=' p-5 rounded w-fit ' >
          {/* Guitar */}
          <svg width="55" height="55" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-guitar-icon lucide-guitar"><motion.path d="m11.9 12.1 4.514-4.514" /><motion.path d="M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z" /><motion.path d="m6 16 2 2" /><motion.path d="M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z" /></svg>
        </div>

      </div>
    </section>
  )
}