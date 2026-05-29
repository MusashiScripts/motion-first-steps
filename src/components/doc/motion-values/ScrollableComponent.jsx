//import { useInView } from 'motion/react'
import { motion } from 'motion/react'
import { ScrollableContainer } from '../../ScrollableContainer'

const variants = {
  show: { filter: 'none', x: 0, transition: { duration: 0.5 } },
  hidden: { filter: 'blur(8px)', x: -50, }
}

export function ScrollableComponent() {
  //const isInView = useInView(ref)

  return (
    <ScrollableContainer>
      <motion.p
        className='text-3xl font-semibold'
        variants={variants}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true }}
      >
        Hello
      </motion.p>
    </ScrollableContainer>
  )
}