import { useInView, usePageInView } from 'motion/react'
import { useEffect, useRef } from 'react'

export function PageViewTracker() {
  const videoRef = useRef(null)
  const isInView = useInView(videoRef)
  const isPageInView = usePageInView()

  useEffect(() => {
    if (isPageInView) {
      isInView ? videoRef.current.play() : videoRef.current.pause()
    }

    if (!isPageInView && isInView) {
      videoRef.current.pause()
    }

  }, [isInView, isPageInView])


  return (
    <div className="mx-auto flex flex-col items-center gap-10">
      <h2 className="text-2xl font-bold bg-linear-to-r from-blue-300 to-blue-500 text-transparent bg-clip-text ">ScrollVideo & PageTracker</h2>
      <div className="max-w-120 w-full ">
        <video ref={videoRef} loop muted src="/video-1.mp4" className="w-full object-cover aspect-square rounded-2xl" />
      </div>
    </div>
  )
}