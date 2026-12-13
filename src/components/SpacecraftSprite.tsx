import { SpacecraftConfig } from '../data/spacecraft';

interface SpacecraftSpriteProps {
  ship: SpacecraftConfig;
}

export function SpacecraftSprite({ ship }: SpacecraftSpriteProps) {
  return (
    <div
      data-ship-id={ship.id}
      className={[
        'absolute top-0 left-0 pointer-events-none select-none opacity-0 will-change-transform',
        ship.desktopOnly ? 'hidden md:block' : 'block',
        ship.widthClass
      ].join(' ')}
      style={{ transformOrigin: 'center center' }}
    >
      <img
        src={ship.src}
        alt=""
        draggable={false}
        className={`block w-full h-auto pointer-events-none select-none ${ship.glowClass}`}
      />
    </div>
  );
}
