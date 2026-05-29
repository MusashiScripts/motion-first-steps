import { mangas } from '../../utils/mocks'
import { AnimatedText } from '../course/AnimatedText'
import { ParallaxCard } from './ParallaxCard'

export function ParallaxFeatures() {
  return (
    <section id='parallaxEffect' className="min-h-screen flex flex-col justify-center items-center bg-neutral-900 gap-3">

      <div className="mx-auto flex flex-col gap-10 max-w-4xl">
        <AnimatedText text='ParallaxScroll Features' className='text-neutral-200 text-center font-bold text-5xl' />
        {mangas.map(manga =>
          <ParallaxCard key={manga.id} manga={manga} />
        )
        }
      </div>
    </section>
  )
}