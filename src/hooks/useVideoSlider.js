import { /* useEffect, */ useRef, useState } from 'react'

export const useVideoSlider = () => {
  const [videoIndex, setVideoIndex] = useState(1)
  const currentVideo = `/video-${videoIndex}.mp4`
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)

  const [direction, setDirection] = useState('forwards')

  /*   useEffect(() => {
      const video = videoRef.current
      if (!video) return
  
      if (!isInView) return video.pause()
  
      isPlaying ? video.play() : video.pause()
    }, [isInView, isPlaying, videoIndex]) */

  /* useEffect(() => {
    isPlaying ? videoRef.current.play() : videoRef.current.pause()

  }, [videoIndex, isPlaying]) */


  const reset = () => {
    setVideoIndex(1)
    if (direction === 'backwards') {
      setDirection('forwards')
    }
  }

  const goNextVideo = () => {
    if (direction === 'backwards') {
      setDirection('forwards')
    }

    setVideoIndex(prevIndex => prevIndex + 1)
  }

  const goPrevVideo = () => {
    if (direction === 'forwards') {
      setDirection('backwards')
    }

    setVideoIndex(prevIndex => prevIndex - 1)
  }

  const isFirstVideo = videoIndex === 1
  const isLastVideo = videoIndex === 3

  const pauseVideo = () => {
    videoRef.current.pause()
    setIsPlaying(false)
  }

  const playVideo = () => {
    videoRef.current.play()
    setIsPlaying(true)
  }

  const handleVideoEnded = () => {
    if (direction !== 'forwards') {
      setDirection('forwards')
    }
    return videoIndex < 3 ? setVideoIndex(prevIndex => prevIndex + 1) : setVideoIndex(1)
  }

  const handleLoadedData = () => {
    isPlaying ? videoRef.current.play() : videoRef.current.pause()
  }

  return { currentVideo, isPlaying, reset, goPrevVideo, goNextVideo, playVideo, pauseVideo, isFirstVideo, isLastVideo, handleVideoEnded, handleLoadedData, videoRef, direction, videoIndex }

}