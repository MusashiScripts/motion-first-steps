import { stagger, useAnimate, useInView } from 'motion/react'
import { useEffect, useRef } from 'react'

/* ESTO DE AQUI ES LO MAS PARECIDO A timeline() method de GSAP  */

export function Sequences() {
  const [scope, animate] = useAnimate()
  const isInView = useInView(scope)
  const InViewFirstTime = useRef(true)

  useEffect(() => {
    if (isInView && InViewFirstTime.current) {
      animate([
        ['.heading', { opacity: [0, 1], y: [-30, 0], filter: ['blur(10px)', 'none'] }, {}],
        ['.subheading > p', { opacity: [0, 1], x: [-30, 0] }, { delay: stagger(0.5) }]
      ])

      InViewFirstTime.current = false

    }
  }, [animate, isInView])

  return (
    <div ref={scope} className="w-full flex flex-col justify-between gap-20 text-white px-5">
      <h2 className="heading text-center font-bold text-4xl">Sequences</h2>

      <div className="w-full flex items-center justify-between subheading">
        <p>Subheading Text 1</p>
        <p>Subheading Text 2</p>
      </div>

    </div>
  )

}