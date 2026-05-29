import {
  Sword,
  Leaf,
  Flame,
  Ship,
  SportShoe,
  Ghost
} from 'lucide-react'


export const games = [
  {
    id: '1',
    title: 'Crimson Desert',
    thumbnail: '/Crimson-Desert.jfif',
  },
  {
    id: '2',
    title: 'Red Dead Redemption 2',
    thumbnail: '/rdr2.jfif'
  },
  {
    id: '3',
    title: 'The Last of Us Part 1',
    thumbnail: '/tlou1.jpg'
  },
  {
    id: '4',
    title: 'Mario Oddysey',
    thumbnail: '/mario-oddysey.jfif'
  },
  {
    id: '5',
    title: 'Sekiro',
    thumbnail: '/sekiro.jpg'
  },
  {
    id: '6',
    title: 'Donkey Kong Bananza',
    thumbnail: '/donkey-kong.jfif'
  },
  {
    id: '7',
    title: 'Mario Kart World',
    thumbnail: '/mario-kart.jfif'
  },
]

export const navLinks = [
  {
    label: 'Scroll',
    href: '#scroll'
  },
  {
    label: 'Svgs',
    href: '#svg-animations'
  },
  {
    label: 'Parallax',
    href: '#parallaxEffect'
  },
  {
    label: 'Slider',
    href: '#video-slider'
  }
]

export const mangas = [
  {
    id: '1',
    title: 'Berserk',
    author: 'Kentaro Miura',
    thumbnail: '/berserk.jfif',
    description:
      'Sigue a Guts, un guerrero solitario marcado por un destino cruel, mientras lucha contra demonios y su propio pasado en un mundo oscuro y brutal.',
    Icon: Sword
  },
  {
    id: '2',
    title: 'Vagabond',
    author: 'Takehiko Inoue',
    thumbnail: '/vagabond.jfif',
    description:
      'La historia de Miyamoto Musashi, un espadachín en busca de fuerza y significado, recorriendo un camino de disciplina, soledad y autodescubrimiento.',
    Icon: Leaf
  },
  {
    id: '3',
    title: 'Kagurabachi',
    author: 'Takeru Hokazono',
    thumbnail: '/Kagurabachi.jfif',
    description:
      'Chihiro busca venganza tras la muerte de su padre, usando espadas mágicas en un mundo donde la hechicería y la violencia se entrelazan.',
    Icon: Flame
  },
  {
    id: '4',
    title: 'Vinland Saga',
    author: 'Makoto Yukimura',
    thumbnail: '/Vinland_Saga.jfif',
    description:
      'Una épica historia vikinga sobre venganza, guerra y redención, centrada en Thorfinn y su lucha por encontrar un propósito más allá del combate.',
    Icon: Ship
  },
  {
    id: '5',
    title: 'Slam Dunk',
    author: 'Takehiko Inoue',
    thumbnail: '/SlamDunk.jfif',
    description:
      'Hanamichi Sakuragi, un problemático estudiante, descubre el baloncesto y lucha por mejorar mientras vive intensas rivalidades y amistades.',
    Icon: SportShoe
  },
  {
    id: '6',
    title: 'Tokyo Ghoul',
    author: 'Sui Ishida',
    thumbnail: '/tokyo_ghoul.jfif',
    description:
      'Kaneki, tras un accidente, se convierte en mitad ghoul y debe sobrevivir en un mundo donde humanos y monstruos coexisten en constante conflicto.',
    Icon: Ghost
  }
]