import { Counter } from './components/doc/overview/AnimateContent'
import { ExampleMotionValue } from './components/doc/motion-values/Example'
import { KeyframesBox } from './components/doc/overview/KeyframesBox'
import { ScrollableComponent } from './components/doc/motion-values/ScrollableComponent'
import { VariantsComp } from './components/doc/overview/VariantsComp'
import { ScrollLinked } from './components/doc/motion-values/ScrollLinked'
import { ScrollableContainer } from './components/ScrollableContainer'
import { ScrollableTitle } from './components/course/ScrollableTitle'
import { Navbar } from './components/course/Navbar'
import { Sequences } from './components/course/Sequences'
import { PageViewTracker } from './components/doc/hooks/PageViewTracker'
import { AnimatedText } from './components/course/AnimatedText'
import { VideoSlider } from './components/VideoSlider'
import { CursorNavbar } from './components/youtube/CursorNavbar'
import { ParallaxFeatures } from './components/tutorials/ParallaxFeatures'
import { SvgFeatures } from './components/doc/SvgFeatures'

function App() {

  return (
    <>
      <Navbar />

      <main className='relative bg-neutral-900 text-white min-h-screen h-full  w-full flex flex-col items-center pb-30 gap-50'>
        {/* Overview */}
        {/* <KeyframesBox /> */}
        {/* <VariantsComp /> */}
        {/* <Counter /> */}

        {/* Motion Values Overview */}
        {/* <ExampleMotionValue /> */}

        {/* Scroll Animations */}
        {/* <ScrollableComponent /> */}
        {/* <ScrollLinked /> */}
        {/* <ScrollableContainer /> */}

        {/* Course */}
        {/*  <ScrollableTitle /> */}

        <CursorNavbar />

        {/* <SvgFeatures /> */}

        <ParallaxFeatures />

        <section id='scroll' className='w-full flex flex-col items-center gap-75'>
          <Sequences />
          <AnimatedText text='TextSplitting Animations in Motion' className='text-3xl font-semibold' />
          <PageViewTracker />
        </section>

        <section id='video-slider' className='w-full'>
          <VideoSlider />
        </section>

      </main>
    </>

  )
}

export default App
