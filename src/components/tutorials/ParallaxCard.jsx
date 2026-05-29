import { useScroll, useTransform, motion, useMotionTemplate, useSpring } from 'motion/react'
import { useRef } from 'react'

export function ParallaxCard({ manga }) {
  const { Icon, title, author, description, thumbnail } = manga

  const cardRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start']
  })

  const translateY = useTransform(scrollYProgress, [0, 1], [100, -400])
  //const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0])
  const scale = useTransform(scrollYProgress, [0.5, 1], [1, 0.8])
  const blur = useTransform(scrollYProgress, [0.5, 1], [0, 10])

  //Adding some Springs
  const y = useSpring(translateY, {
    stiffness: 100,
    damping: 20,
    mass: 1
  })

  return (
    <div ref={cardRef} className='grid grid-cols-2 items-center gap-20 py-40'>
      <motion.div className='flex flex-col gap-2'
        style={{
          filter: useMotionTemplate`blur(${blur}px)`,
          scale
        }}
      >

        <Icon className='text-white' />

        <div className='flex flex-col gap-2'>
          <h2 className='text-4xl font-bold text-white'>{title}</h2>
          <span
            className='w-fit bg-neutral-700 text-white/90 py-1 px-1.5 rounded-full text-xs font-semibold'>
            {author}
          </span>
        </div>

        <p className='text-lg text-neutral-400 text-balance'>{description}</p>
      </motion.div>

      <motion.div style={{ y }}>
        <img src={thumbnail} alt={`${title} cover`} width={400} height={400} className='rounded-lg' />
      </motion.div>

    </div>
  )
}