import { motion } from 'motion/react'
import { useRef, useState } from 'react'

export function CursorNavbar() {
  return (
    <nav className="bg-neutral-100 min-h-screen grid place-content-center w-full gap-3">
      <h2 className='text-black text-center text-3xl font-bold select-none'>Animated Tabs Navbar</h2>
      <SlideTabs />
    </nav>
  )
}

const SlideTabs = () => {
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0
  })

  const handlePosition = (newPosition) => {
    setPosition(newPosition)
  }

  const handleMouseLeave = () => {
    setPosition(prevState => ({
      ...prevState,
      opacity: 0
    }))
  }

  return (
    <ul onMouseLeave={handleMouseLeave} className="relative mx-auto w-fit flex rounded-full border-2 border-black bg-white p-1">
      <Tab handlePosition={handlePosition} >Home</Tab>
      <Tab handlePosition={handlePosition} >Pricing</Tab>
      <Tab handlePosition={handlePosition} >Features</Tab>
      <Tab handlePosition={handlePosition} >Docs</Tab>
      <Tab handlePosition={handlePosition} >Blog</Tab>

      <Cursor position={position} />
    </ul>
  )
}

const Tab = ({ children, handlePosition }) => {
  const tabRef = useRef(null)

  const handleMouseEnter = () => {
    if (!tabRef.current) return

    //console.log({ ref: tabRef.current })

    const { width } = tabRef.current.getBoundingClientRect()
    //console.log({ width })
    const left = tabRef.current.offsetLeft

    //console.log({ left })

    handlePosition({
      left,
      width,
      opacity: 1
    })

  }


  return (
    <li
      ref={tabRef}
      onMouseEnter={handleMouseEnter}
      className="relative block cursor-pointer px-3 py-1.5 text-xs uppercase text-white mix-blend-difference md:px-5 md:py-3 md:text-base z-10">
      {children}
    </li>
  )
}

const Cursor = ({ position }) => {
  return (
    <motion.li
      animate={position}
      className='absolute bg-black rounded-full h-7 md:h-12 z-0' />
  )
}