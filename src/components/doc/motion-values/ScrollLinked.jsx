//import { useState } from 'react'
import { games } from '../../../utils/mocks'
import { ScrollableContainer } from '../../ScrollableContainer'
import { motion } from 'motion/react'

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.4,
      /* when: 'beforeChildren' */
    }
  }
}

const title = {
  hidden: { opacity: 0, x: -30, filter: 'blur(10px)' },
  visible: { opacity: 1, x: 0, filter: 'none', transition: { duration: 0.3 } }
}

const featuresContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.5
      /* when: 'beforeChildren' */
    }
  }
}

const card = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
}

export function ScrollLinked() {
  /* const [showGrid, setShowGrid] = useState(false) */

  return (
    <ScrollableContainer >
      <motion.div className='w-full max-w-6xl mx-auto px-4'
        variants={container}
        initial='hidden'
        whileInView='visible'
      >
        <motion.h1 className='text-center text-5xl font-bold mb-10'
          variants={title}
        /* onAnimationComplete={() => setShowGrid(true)} */
        >
          Besto Games
        </motion.h1>

        <motion.div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-8 justify-items-center'
          variants={featuresContainer}
        /* animate={showGrid ? 'visible' : 'hidden'} */
        >
          {games.map(game =>
            <Card key={game.id} game={game} />
          )}
        </motion.div>
      </motion.div>
    </ScrollableContainer>
  )
}


const Card = ({ game }) => {
  return (
    <motion.div className='w-full max-w-sm rounded-2xl bg-white text-black p-5 flex flex-col gap-4
      shadow-[0_3px_10px_rgb(255,255,255,0.2)]'
      variants={card}
    >
      <h2 className='font-bold text-xl'>{game.title}</h2>

      <picture className='w-full h-100 overflow-hidden rounded-xl'>
        <img src={game.thumbnail} alt={`Picture of ${game.title} name`} className=' w-full h-full object-cover aspect-square' />
      </picture>

    </motion.div>
  )
}