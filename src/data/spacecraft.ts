export interface SpacecraftKeyframe {
  x: string;
  y: string;
  rotation: number;
  scale: number;
  opacity: number;
}

export interface SpacecraftConfig {
  id: string;
  name: string;
  src: string;
  /** Start offset (0..1) inside the master #projects non-overlapping timeline */
  startAt: number;
  /** Duration fraction (0..1) inside the master #projects timeline */
  duration: number;
  widthClass: string;
  glowClass: string;
  desktopOnly?: boolean;
  from: SpacecraftKeyframe;
  mid: SpacecraftKeyframe;
  to: SpacecraftKeyframe;
}

/**
 * Strictly non-overlapping 4-wave choreography scoped exclusively to #projects.
 * Zero overlap with Darth Vader (#hero/#about), zero overlap with Golden Logo (#skills/#contact),
 * and >=26vh vertical lane separation between any simultaneous ships.
 */
export const SPACECRAFT_FLEET: SpacecraftConfig[] = [
  // Wave 1 (0.00 -> 0.26): Image 1's 3 starfighters in 3 parallel separated lanes
  {
    id: 'ship-xwing',
    name: 'X-Wing Starfighter',
    src: './images/sprites/ship-xwing.png',
    startAt: 0.0,
    duration: 0.23,
    widthClass: 'w-40 sm:w-56 md:w-64 lg:w-72',
    glowClass: 'drop-shadow-[0_0_18px_rgba(229,9,20,0.42)]',
    from: { x: '-22vw', y: '32vh', rotation: -4, scale: 0.68, opacity: 0 },
    mid:  { x: '44vw',  y: '18vh', rotation: 1,  scale: 0.94, opacity: 0.84 },
    to:   { x: '114vw', y: '4vh',  rotation: 4,  scale: 1.04, opacity: 0 }
  },
  {
    id: 'ship-bwing',
    name: 'B-Wing Starfighter',
    src: './images/sprites/ship-bwing.png',
    startAt: 0.02,
    duration: 0.23,
    widthClass: 'w-36 sm:w-52 md:w-60 lg:w-64',
    glowClass: 'drop-shadow-[0_0_18px_rgba(108,157,255,0.42)]',
    from: { x: '-26vw', y: '60vh', rotation: 5,  scale: 0.62, opacity: 0 },
    mid:  { x: '40vw',  y: '46vh', rotation: 0,  scale: 0.86, opacity: 0.78 },
    to:   { x: '114vw', y: '32vh', rotation: -4, scale: 0.96, opacity: 0 }
  },
  {
    id: 'ship-awing',
    name: 'A-Wing Interceptor',
    src: './images/sprites/ship-awing.png',
    startAt: 0.04,
    duration: 0.22,
    widthClass: 'md:w-56 lg:w-64',
    glowClass: 'drop-shadow-[0_0_18px_rgba(229,9,20,0.42)]',
    desktopOnly: true,
    from: { x: '-20vw', y: '86vh', rotation: -5, scale: 0.58, opacity: 0 },
    mid:  { x: '48vw',  y: '74vh', rotation: 0,  scale: 0.82, opacity: 0.8 },
    to:   { x: '116vw', y: '60vh', rotation: 4,  scale: 0.92, opacity: 0 }
  },

  // Wave 2 (0.27 -> 0.52): Image 2 TIE Interceptor (Top) + Image 3 Neon Starfighter (Bottom)
  {
    id: 'ship-tie-interceptor',
    name: 'TIE Interceptor',
    src: './images/sprites/ship-tie-interceptor.png',
    startAt: 0.27,
    duration: 0.23,
    widthClass: 'w-36 sm:w-48 md:w-56 lg:w-64',
    glowClass: 'drop-shadow-[0_0_18px_rgba(229,9,20,0.42)]',
    from: { x: '114vw', y: '10vh', rotation: -6, scale: 0.58, opacity: 0 },
    mid:  { x: '48vw',  y: '18vh', rotation: 0,  scale: 0.88, opacity: 0.8 },
    to:   { x: '-24vw', y: '26vh', rotation: 6,  scale: 0.96, opacity: 0 }
  },
  {
    id: 'ship-neon-xwing',
    name: 'High-Speed Neon Starfighter',
    src: './images/sprites/ship-neon-xwing.png',
    startAt: 0.29,
    duration: 0.23,
    widthClass: 'w-44 sm:w-60 md:w-72 lg:w-80',
    glowClass: 'drop-shadow-[0_0_22px_rgba(255,118,52,0.45)]',
    from: { x: '-24vw', y: '82vh', rotation: -4, scale: 0.7,  opacity: 0 },
    mid:  { x: '46vw',  y: '70vh', rotation: 0,  scale: 1.0,  opacity: 0.86 },
    to:   { x: '116vw', y: '56vh', rotation: 4,  scale: 1.1,  opacity: 0 }
  },

  // Wave 3 (0.54 -> 0.78): Image 4 Red Jedi Fighter (Top) + Image 5 Yellow Jedi Fighter (Bottom)
  {
    id: 'ship-jedi-red',
    name: 'Red-and-White Jedi Starfighter',
    src: './images/sprites/ship-jedi-red.png',
    startAt: 0.54,
    duration: 0.22,
    widthClass: 'md:w-56 lg:w-64',
    glowClass: 'drop-shadow-[0_0_18px_rgba(229,9,20,0.42)]',
    desktopOnly: true,
    from: { x: '114vw', y: '12vh', rotation: 4,  scale: 0.64, opacity: 0 },
    mid:  { x: '48vw',  y: '22vh', rotation: -1, scale: 0.9,  opacity: 0.82 },
    to:   { x: '-24vw', y: '32vh', rotation: -5, scale: 0.98, opacity: 0 }
  },
  {
    id: 'ship-jedi-yellow',
    name: 'Yellow-and-Gray Jedi Starfighter',
    src: './images/sprites/ship-jedi-yellow.png',
    startAt: 0.56,
    duration: 0.22,
    widthClass: 'w-40 sm:w-52 md:w-60 lg:w-68',
    glowClass: 'drop-shadow-[0_0_18px_rgba(245,197,24,0.38)]',
    from: { x: '116vw', y: '64vh', rotation: 5,  scale: 0.6,  opacity: 0 },
    mid:  { x: '46vw',  y: '74vh', rotation: 0,  scale: 0.86, opacity: 0.8 },
    to:   { x: '-24vw', y: '82vh', rotation: -4, scale: 0.94, opacity: 0 }
  },

  // Wave 4 (0.79 -> 1.00): Image 6 Imperial TIE Fighter Solo Finale Pass
  {
    id: 'ship-tie-fighter',
    name: 'Imperial TIE Fighter',
    src: './images/sprites/ship-tie-fighter.png',
    startAt: 0.79,
    duration: 0.21,
    widthClass: 'w-36 sm:w-48 md:w-52 lg:w-60',
    glowClass: 'drop-shadow-[0_0_16px_rgba(190,215,255,0.3)]',
    from: { x: '114vw', y: '40vh', rotation: -4, scale: 0.54, opacity: 0 },
    mid:  { x: '48vw',  y: '32vh', rotation: 2,  scale: 0.84, opacity: 0.78 },
    to:   { x: '-24vw', y: '22vh', rotation: 7,  scale: 0.92, opacity: 0 }
  }
];
