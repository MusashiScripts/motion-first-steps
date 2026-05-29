import { useMotionValue, useTransform, motion, useMotionValueEvent } from 'motion/react'

//Read Doc

export function ExampleMotionValue() {
  const x = useMotionValue(0)

  /* useMotionValue hook return a motionValue */

  //x.set(100)

  /*helper hook to handler motionValues Events
     - change
     - animationStart
     - animationComplete
     - animationCancel
  */
  useMotionValueEvent(x, 'change', (latest) => console.log({ x: latest }))

  /* useTransform return a motionValue that will suscribe to the motionValue that receive as argument
    useTransform(motionValue, inputRange:[], outputRange:[], options?:)
    useTransform(() => transformFunction)
  */
  const opacity = useTransform(
    x,
    [-200, 0, 200],
    [0, 1, 0],
    { clamp: false }
  )

  useMotionValueEvent(opacity, 'change', (latest) => console.log({ opacity: latest }))

  // Will change opacity as element is dragged left/right
  return <motion.div className='w-20 h-15 hover:cursor-grab active:cursor-grabbing bg-violet-800 rounded-lg' drag="x" style={{ x, opacity }} />
}