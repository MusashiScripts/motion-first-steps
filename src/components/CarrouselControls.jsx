import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'

export function SliderControls({ goPrev, goNext, reset, isFirstVideo, isLastVideo, isPlaying, pauseVideo, playVideo }) {



  return (
    <div className='mx-auto bg-neutral-800 mt-5 py-2 px-6 rounded-lg shadow-[0px_2px_3px_-1px_rgba(255,255,255,0.1),0px_1px_0px_0px_rgba(255,255,255,0.02),0px_0px_0px_1px_rgba(255,255,255,0.08)] mb-2 '>
      <div className='flex items-center justify-center gap-5 '>
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className='cursor-pointer disabled:opacity-30 disabled:cursor-default' onClick={goPrev} disabled={isFirstVideo}>
          <ChevronLeft />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className='cursor-pointer' onClick={isPlaying ? pauseVideo : playVideo}>
          {isPlaying ? <Pause /> : <Play />}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className='cursor-pointer disabled:opacity-30 disabled:cursor-default' onClick={goNext} disabled={isLastVideo}>
          <ChevronRight />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          className='cursor-pointer ' onClick={reset}>
          <RotateCcw />
        </motion.button>

      </div>
    </div>
  )
}