import { useState } from 'react'
import { motion, stagger } from 'motion/react'

const list = {
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      when: 'beforeChildren',
      delayChildren: stagger(0.1)
    }
  },
  hidden: {
    scale: 0,
    opacity: 0,
    transition: {
      when: 'afterChildren',
      staggerChildren: 0.1,
    }
  }
}

const item = {
  visible: { opacity: 1, y: 0 },
  hidden: { opacity: 0, y: 20 }
}

export function VariantsComp() {
  const [isVisible, setIsVisible] = useState(true)

  const toggleVisibility = () => {
    setIsVisible(!isVisible)
  }

  return (
    <div className="flex flex-col items-center gap-10">
      <motion.ul
        variants={list}
        className="bg-neutral-800 px-5 py-2 rounded-xl flex items-center justify-center gap-5"
        animate={isVisible ? 'visible' : 'hidden'}
      >

        {[0, 1, 2, 3, 4].map((_, index) =>
          <motion.li
            variants={item}
            key={index}
            className="size-20 bg-purple-800 rounded-2xl" />
        )}

      </motion.ul>

      <motion.button
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9, y: 1 }}
        onClick={toggleVisibility}
        className='font-bold text-lg border px-5 py-1 rounded-lg cursor-pointer bg-black border-white'>
        {isVisible ? 'Hide' : 'Show'}
      </motion.button>
    </div>
  )
}