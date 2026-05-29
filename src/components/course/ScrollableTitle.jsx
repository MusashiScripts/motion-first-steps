import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

/* const variants = {
  hidden: { opacity: 0, y: -30, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'none' }
} */

export function ScrollableTitle() {
  const targetRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['end end', 'end center']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, -30])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.7])

  useMotionValueEvent(scrollYProgress, 'change', () => {
    console.log({ scrollYProgress })
  })

  return (
    <motion.section className='min-h-screen w-full flex justify-center border border-white'
      ref={targetRef}
      style={{ opacity }}
    >
      <motion.h1
        style={{ y, scale }}
        className='text-4xl font-semibold mt-40'
      >
        This is an Animated Scroll Title
      </motion.h1>
    </motion.section>
  )
}