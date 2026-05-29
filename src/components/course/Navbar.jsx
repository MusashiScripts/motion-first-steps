import { useRef, useState } from 'react'
import { navLinks } from '../../utils/mocks'
import { Motion } from '../icons/Motion'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'

const variants = {
  hidden: { y: '-100%', transition: { duration: 0.2 } },
  visible: { y: 0, transition: { duration: 0.2 } }
}

export function Navbar() {
  const [isHidden, setIsHidden] = useState(false)
  const { scrollY } = useScroll()
  const lastY = useRef(0)

  useMotionValueEvent(scrollY, 'change', (current) => {
    const difference = current - lastY.current

    if (Math.abs(difference) > 50) {
      setIsHidden(difference > 0)

      //console.log({ lastY: lastY.current, current })
      lastY.current = current
    }
  })

  return (
    <header className="fixed top-0 pt-2 z-10  text-black flex justify-center w-full">
      <motion.nav className='flex items-center justify-between gap-3 bg-white p-5 rounded-3xl shadow-[0_3px_10px_rgb(255,255,255,0.2)]
        *:rounded-xl *:border *:border-gray-200 *:px-3 *:py-1 *:hover:bg-gray-300 *:transition-colors
        *:font-semibold'
        variants={variants}
        animate={isHidden ? 'hidden' : 'visible'}
        whileHover='visible'
      >
        <a href="#" className='bg-gray-200'>
          <Motion />
        </a>

        {navLinks.map((link, index) =>
          <a key={index} href={link.href} className='bg-gray-200' >{link.label}</a>
        )}
      </motion.nav>
    </header>
  )
}