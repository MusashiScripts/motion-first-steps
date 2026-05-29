import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const defaultAnimations = {
  hidden: {
    y: -20,
    opacity: 0,
    filter: 'blur(10px)'
  },
  visible: {
    y: 0,
    opacity: 1,
    filter: 'none'
  }
}

export function AnimatedText({ text, className }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { amount: 0.8, once: true })

  //const textSpltitedByChars = text.split('')
  const textSplitedByWords = text.split(' ')

  return (
    <p className={`${className}`}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden
        ref={ref}
        initial='hidden'
        animate={isInView ? 'visible' : 'hidden'}
        transition={{ staggerChildren: 0.07 }}
      >

        {/* Forma para solo palabras */}
        {textSplitedByWords.map((word, index) =>
          <span key={index}>
            <motion.span
              className='inline-block'
              variants={defaultAnimations}
            >
              {word}
            </motion.span>
            {index < textSplitedByWords.length - 1 && <span className='inline-block'>&nbsp;</span>}
          </span>
        )}

        {/* Forma correcta para cada caracter, chequear para cuando hayan lineas (oraciones) */}
        {/* {textSplitedByWords.map((word, index) =>
          <span className='inline-block' key={index}>
            {word.split('').map((char, i) =>
              <motion.span
                className='inline-block'
                variants={defaultAnimations}
                key={i}>
                {char}
              </motion.span>
            )}
            <span className='inline-block'>&nbsp;</span>
          </span>
        )} */}



      </motion.span>
    </p>
  )
}