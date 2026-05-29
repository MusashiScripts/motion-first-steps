import { ArrowRight } from 'lucide-react'
//import { useAnimate } from 'motion/react'
import { AnimatePresence, motion } from 'motion/react'
import { AnimatedText } from './course/AnimatedText'
import { SliderControls } from './CarrouselControls'
import { useVideoSlider } from '../hooks/useVideoSlider'

/* 👉 Cuando usas variants, Motion automáticamente pasa el custom desde AnimatePresence al componente hijo.
  pd: para que funcionara como queria igual tuve q pasarle el custom el hijo xd
*/

const variants = {
  'hidden': (direction) => (
    { x: direction === 'forwards' ? '100%' : '-100%', opacity: 0 }
  ),
  'visible': { x: 0, opacity: 1, rotate: [-45, 45, -45, 45, 0], transition: { type: 'spring', stiffness: 200, damping: 12, mass: 1 } },
  'exit': (direction) => ({ x: direction === 'forwards' ? '-100%' : '100%', opacity: 0 })
}

/* Cuando no estás usando variants,sino estes usando funciones inline: debes pasar custom al hijo de  AnimatePresence */

export function VideoSlider() {
  //const [scope, animate] = useAnimate()
  const { currentVideo, handleVideoEnded, handleLoadedData, isFirstVideo, isLastVideo, goPrevVideo, goNextVideo, reset, isPlaying, pauseVideo, playVideo, videoRef, direction, videoIndex } = useVideoSlider()

  //usePresenceData() hook

  //Forma GSAP, controlando manualmente, imperativamente y no declarativa
  /* useEffect(() => {
    animate(videoRef.current, { x: ['100%', 0] }, {})
  }, [videoIndex, animate]) */

  /* Forma declarativa mas 'Motion Way' seria como lo deje, es decir, key + animate props */

  return (
    <div className='overflow-hidden'>
      <AnimatedText text='Video Slider' className='text-4xl font-semibold text-center mb-10' />
      <div className="relative flex justify-center items-center max-w-140 w-full mx-auto " >
        <a href='#' className="flex justify-center items-center gap-3 px-4 py-2.5 md:px-6 md:py-3 bg-black rounded-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
          Explora
          <button className="bounce-right cursor-pointer ">
            <ArrowRight />
          </button>
        </a>

        <AnimatePresence mode='wait' custom={direction} >
          <motion.video
            custom={direction}
            variants={variants}
            key={videoIndex}
            initial='hidden'
            animate='visible'
            transition={{ duration: 0.15 }}
            exit='exit'
            ref={videoRef}
            src={currentVideo}
            onEnded={handleVideoEnded}
            onLoadedData={handleLoadedData}
            muted
            className="object-cover  rounded-xl aspect-square shadow-[0_3px_10px_rgb(255,255,255,0.2)] pointer-events-none w-full " />
        </AnimatePresence>

      </div >

      <div className='flex justify-center items-center '>
        <SliderControls goPrev={goPrevVideo} goNext={goNextVideo} reset={reset} isFirstVideo={isFirstVideo} isLastVideo={isLastVideo} pauseVideo={pauseVideo} playVideo={playVideo} isPlaying={isPlaying} />
      </div>

    </div>

  )
}