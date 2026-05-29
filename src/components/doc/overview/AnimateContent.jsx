import { useMotionValue, motion, animate, useTransform } from 'motion/react'
import { useEffect } from 'react'

export function Counter() {
  const count = useMotionValue(0)

  console.log({ count })


  // Transformamos el valor para redondearlo
  const rounded = useTransform(count, (latest) => Math.round(latest))

  useEffect(() => {
    const controls = animate(count, 100, { duration: 5 })
    console.log({ controls })
    return () => controls.stop()
  }, [count])

  return <motion.pre style={text}>{rounded}</motion.pre>
}

const text = {
  fontSize: 64,
  color: '#8df0cc',
}