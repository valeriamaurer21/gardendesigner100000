import type { PlantIconType } from '@/data/plants';

interface PlantSvgProps {
  iconType: PlantIconType;
  foliage: string;
  bloom?: string;
  size?: number;
  className?: string;
  altText?: string;
  image?: string;
}

export default function PlantSvg({ iconType, foliage, bloom, size = 80, className, altText, image }: PlantSvgProps) {
  if (image) {
    return (
      <img
        src={image}
        alt={altText ?? ''}
        width={size}
        height={size}
        className={className}
        style={{ objectFit: 'cover', borderRadius: '0.5rem' }}
      />
    );
  }
  const bloomColor = bloom ?? '#f0f0e8';

  const icons: Record<PlantIconType, React.ReactNode> = {
    flower: (
      <g>
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cx="50" cy="28" rx="9" ry="16"
            fill={bloomColor}
            opacity="0.85"
            transform={`rotate(${angle} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="8" fill="#e8a820" />
        <circle cx="50" cy="50" r="4" fill="#c08010" />
        <ellipse cx="50" cy="82" rx="20" ry="6" fill={foliage} opacity="0.6" />
      </g>
    ),
    grass: (
      <g>
        {[-18, -9, 0, 9, 18].map((offset, i) => (
          <path
            key={i}
            d={`M ${50 + offset} 82 Q ${50 + offset * 1.5} ${50 - i * 2} ${50 + offset * 2.5} ${28 - i * 3}`}
            stroke={foliage}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            opacity={0.6 + i * 0.08}
          />
        ))}
        {[-12, 0, 12].map((offset, i) => (
          <path
            key={`s${i}`}
            d={`M ${50 + offset} 82 Q ${50 + offset * 0.5} ${55 - i * 3} ${50 + offset * -0.5} ${35 - i * 4}`}
            stroke={foliage}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            opacity="0.5"
          />
        ))}
        <ellipse cx="50" cy="84" rx="24" ry="5" fill={foliage} opacity="0.3" />
      </g>
    ),
    vine: (
      <g>
        <path d="M 20 82 Q 35 60 50 70 Q 65 50 80 82" stroke={foliage} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M 25 82 Q 40 55 55 65 Q 70 45 78 80" stroke={foliage} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
        {[
          { x: 35, y: 62, r: 0 }, { x: 50, y: 68, r: 45 }, { x: 65, y: 52, r: 90 },
          { x: 72, y: 62, r: 135 }, { x: 28, y: 72, r: 180 },
        ].map((leaf, i) => (
          <ellipse
            key={i}
            cx={leaf.x} cy={leaf.y} rx="8" ry="4"
            fill={foliage}
            opacity="0.8"
            transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
          />
        ))}
        {bloom && (
          <>
            <circle cx="50" cy="66" r="5" fill={bloomColor} opacity="0.9" />
            <circle cx="68" cy="55" r="4" fill={bloomColor} opacity="0.8" />
          </>
        )}
      </g>
    ),
    shrub: (
      <g>
        <ellipse cx="50" cy="55" rx="32" ry="28" fill={foliage} opacity="0.5" />
        <ellipse cx="35" cy="50" rx="18" ry="20" fill={foliage} opacity="0.7" />
        <ellipse cx="62" cy="52" rx="20" ry="22" fill={foliage} opacity="0.6" />
        <ellipse cx="50" cy="45" rx="16" ry="15" fill={foliage} opacity="0.85" />
        <circle cx="40" cy="48" r="6" fill={foliage} opacity="0.9" />
        <circle cx="58" cy="50" r="7" fill={foliage} opacity="0.9" />
        <circle cx="50" cy="42" r="5" fill={foliage} opacity="0.95" />
        {bloom && bloom !== '#f0f0e8' && (
          <>
            <circle cx="38" cy="46" r="3" fill={bloomColor} opacity="0.8" />
            <circle cx="55" cy="48" r="3" fill={bloomColor} opacity="0.8" />
            <circle cx="48" cy="40" r="2.5" fill={bloomColor} opacity="0.8" />
          </>
        )}
        <ellipse cx="50" cy="82" rx="28" ry="4" fill={foliage} opacity="0.2" />
      </g>
    ),
    'evergreen-shrub': (
      <g>
        <ellipse cx="50" cy="55" rx="30" ry="26" fill={foliage} opacity="0.4" />
        {[-20, -8, 4, 16].map((offset, i) => (
          <g key={i}>
            <ellipse cx={50 + offset} cy={48 + i * 4} rx="12" ry="16" fill={foliage} opacity={0.6 + i * 0.08} />
            <path
              d={`M ${50 + offset} ${32 + i * 4} L ${50 + offset - 8} ${52 + i * 4} L ${50 + offset + 8} ${52 + i * 4} Z`}
              fill={foliage}
              opacity={0.7 + i * 0.05}
            />
          </g>
        ))}
        <ellipse cx="50" cy="82" rx="26" ry="4" fill={foliage} opacity="0.2" />
      </g>
    ),
    'ornamental-tree': (
      <g>
        <rect x="47" y="60" width="6" height="22" rx="2" fill="#6b5a3e" />
        <ellipse cx="50" cy="42" rx="28" ry="24" fill={foliage} opacity="0.5" />
        <ellipse cx="38" cy="38" rx="16" ry="16" fill={foliage} opacity="0.7" />
        <ellipse cx="60" cy="40" rx="18" ry="18" fill={foliage} opacity="0.65" />
        <ellipse cx="50" cy="32" rx="14" ry="14" fill={foliage} opacity="0.85" />
        <circle cx="42" cy="36" r="5" fill={foliage} opacity="0.9" />
        <circle cx="56" cy="38" r="6" fill={foliage} opacity="0.9" />
        {bloom && bloom !== '#f0f0e8' && (
          <>
            <circle cx="40" cy="34" r="2.5" fill={bloomColor} opacity="0.85" />
            <circle cx="54" cy="36" r="2.5" fill={bloomColor} opacity="0.85" />
            <circle cx="48" cy="30" r="2" fill={bloomColor} opacity="0.85" />
          </>
        )}
        <ellipse cx="50" cy="84" rx="24" ry="3" fill={foliage} opacity="0.15" />
      </g>
    ),
    'shade-tree': (
      <g>
        <rect x="46" y="52" width="8" height="32" rx="3" fill="#6b5a3e" />
        <ellipse cx="50" cy="38" rx="38" ry="32" fill={foliage} opacity="0.45" />
        <ellipse cx="32" cy="34" rx="20" ry="20" fill={foliage} opacity="0.65" />
        <ellipse cx="66" cy="36" rx="22" ry="22" fill={foliage} opacity="0.6" />
        <ellipse cx="50" cy="24" rx="18" ry="16" fill={foliage} opacity="0.75" />
        <ellipse cx="38" cy="42" rx="14" ry="12" fill={foliage} opacity="0.8" />
        <ellipse cx="60" cy="44" rx="16" ry="13" fill={foliage} opacity="0.75" />
        <circle cx="30" cy="30" r="7" fill={foliage} opacity="0.9" />
        <circle cx="68" cy="32" r="8" fill={foliage} opacity="0.9" />
        <circle cx="50" cy="22" r="6" fill={foliage} opacity="0.95" />
        <ellipse cx="50" cy="86" rx="32" ry="3" fill={foliage} opacity="0.12" />
      </g>
    ),
    'evergreen-tree': (
      <g>
        <rect x="47" y="72" width="6" height="14" rx="2" fill="#6b5a3e" />
        <path d="M 50 12 L 30 38 L 40 38 L 24 58 L 38 58 L 20 78 L 80 78 L 62 58 L 76 58 L 60 38 L 70 38 Z" fill={foliage} opacity="0.7" />
        <path d="M 50 12 L 34 36 L 42 36 L 28 56 L 40 56 L 26 76 L 74 76 L 60 56 L 72 56 L 58 36 L 66 36 Z" fill={foliage} opacity="0.85" />
        <path d="M 50 16 L 38 34 L 46 34 L 34 52 L 42 52 L 32 70 L 68 70 L 58 52 L 66 52 L 54 34 L 62 34 Z" fill={foliage} opacity="0.95" />
        <ellipse cx="50" cy="86" rx="28" ry="3" fill={foliage} opacity="0.12" />
      </g>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden={altText ? undefined : "true"}
      role={altText ? "img" : undefined}
      aria-label={altText}
    >
      {altText && <title>{altText}</title>}
      {icons[iconType]}
    </svg>
  );
}
