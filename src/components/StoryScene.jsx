import { settingPalettes } from '../styles.js';

const settingElements = {
  s1: (accent) => (
    <>
      {/* Trees */}
      <polygon points="80,180 100,80 120,180" fill="#228B22" />
      <polygon points="60,180 100,60 140,180" fill="#2E8B57" opacity="0.7" />
      <polygon points="320,180 340,90 360,180" fill="#228B22" />
      <polygon points="300,180 340,70 380,180" fill="#2E8B57" opacity="0.7" />
      {/* Mushrooms */}
      <ellipse cx="170" cy="175" rx="14" ry="8" fill={accent} opacity="0.8" />
      <rect x="167" y="175" width="6" height="10" fill="#DDD" rx="2" />
      <ellipse cx="260" cy="178" rx="10" ry="6" fill={accent} opacity="0.6" />
      <rect x="257" y="178" width="6" height="8" fill="#DDD" rx="2" />
      {/* Fireflies */}
      <circle cx="130" cy="120" r="3" fill="#FFD700" opacity="0.8" />
      <circle cx="290" cy="100" r="2" fill="#FFD700" opacity="0.6" />
      <circle cx="200" cy="90" r="2.5" fill="#FFD700" opacity="0.7" />
    </>
  ),
  s2: (accent) => (
    <>
      {/* Coral */}
      <path d="M60,180 Q70,140 80,180 Q90,150 100,180" fill="#FF6347" opacity="0.7" />
      <path d="M320,180 Q330,150 340,180 Q350,145 360,180" fill="#FF7F50" opacity="0.7" />
      {/* Bubbles */}
      <circle cx="150" cy="80" r="8" fill="none" stroke={accent} strokeWidth="1" opacity="0.5" />
      <circle cx="280" cy="60" r="6" fill="none" stroke={accent} strokeWidth="1" opacity="0.4" />
      <circle cx="200" cy="50" r="10" fill="none" stroke={accent} strokeWidth="1" opacity="0.3" />
      {/* Fish */}
      <ellipse cx="100" cy="100" rx="12" ry="6" fill="#FFD700" />
      <polygon points="112,100 122,94 122,106" fill="#FFD700" />
      <circle cx="94" cy="98" r="2" fill="#333" />
      {/* Shells */}
      <ellipse cx="250" cy="178" rx="10" ry="6" fill="#FFB6C1" />
    </>
  ),
  s3: (accent) => (
    <>
      {/* Clouds */}
      <ellipse cx="80" cy="100" rx="40" ry="20" fill="white" opacity="0.6" />
      <ellipse cx="100" cy="90" rx="30" ry="15" fill="white" opacity="0.5" />
      <ellipse cx="320" cy="80" rx="35" ry="18" fill="white" opacity="0.6" />
      {/* Rainbow bridge */}
      <path d="M150,180 Q220,100 290,180" fill="none" stroke="#FF6B6B" strokeWidth="4" opacity="0.5" />
      <path d="M152,176 Q220,98 288,176" fill="none" stroke="#FFD700" strokeWidth="4" opacity="0.5" />
      <path d="M154,172 Q220,96 286,172" fill="none" stroke="#4ECDC4" strokeWidth="4" opacity="0.5" />
      {/* Stars */}
      <text x="180" y="60" fontSize="16" opacity="0.5">⭐</text>
      <text x="260" y="45" fontSize="12" opacity="0.4">✨</text>
    </>
  ),
  s4: (accent) => (
    <>
      {/* House */}
      <rect x="60" y="130" width="60" height="50" fill="#D2691E" rx="4" />
      <polygon points="55,130 90,95 125,130" fill="#8B4513" />
      <rect x="80" y="150" width="15" height="30" fill="#654321" rx="2" />
      <rect x="65" y="140" width="12" height="12" fill={accent} rx="2" />
      {/* Garden */}
      <circle cx="300" cy="165" r="8" fill="#FF69B4" />
      <circle cx="320" cy="168" r="6" fill="#FFD700" />
      <circle cx="340" cy="163" r="7" fill="#FF6347" />
      <line x1="300" y1="165" x2="300" y2="185" stroke="#228B22" strokeWidth="2" />
      <line x1="320" y1="168" x2="320" y2="185" stroke="#228B22" strokeWidth="2" />
      <line x1="340" y1="163" x2="340" y2="185" stroke="#228B22" strokeWidth="2" />
      {/* Well */}
      <rect x="220" y="155" width="30" height="25" fill="#888" rx="4" />
      <line x1="235" y1="140" x2="235" y2="155" stroke="#654321" strokeWidth="3" />
    </>
  ),
  s5: (accent) => (
    <>
      {/* Stars */}
      <circle cx="60" cy="40" r="2" fill={accent} />
      <circle cx="150" cy="30" r="1.5" fill="white" opacity="0.7" />
      <circle cx="280" cy="50" r="2.5" fill={accent} />
      <circle cx="350" cy="25" r="1.5" fill="white" opacity="0.6" />
      <circle cx="120" cy="70" r="2" fill="white" opacity="0.5" />
      <circle cx="320" cy="80" r="1" fill={accent} opacity="0.8" />
      {/* Control panel */}
      <rect x="50" y="140" width="80" height="40" fill="#333" rx="6" />
      <circle cx="70" cy="155" r="5" fill="#FF0000" opacity="0.8" />
      <circle cx="90" cy="155" r="5" fill="#00FF00" opacity="0.8" />
      <circle cx="110" cy="155" r="5" fill="#4169E1" opacity="0.8" />
      {/* Window */}
      <ellipse cx="320" cy="100" rx="40" ry="30" fill="#000033" stroke="#666" strokeWidth="3" />
      <circle cx="310" cy="95" r="2" fill="white" opacity="0.8" />
      <circle cx="330" cy="105" r="1.5" fill="white" opacity="0.6" />
    </>
  ),
  s6: (accent) => (
    <>
      {/* Lollipops */}
      <circle cx="80" cy="120" r="15" fill="#FF69B4" />
      <circle cx="80" cy="120" r="10" fill="white" opacity="0.3" />
      <rect x="78" y="135" width="4" height="45" fill="white" rx="2" />
      <circle cx="340" cy="130" r="12" fill="#9B59B6" />
      <rect x="338" y="142" width="4" height="38" fill="white" rx="2" />
      {/* Cookie bridge */}
      <path d="M140,180 Q200,150 260,180" fill="#D2691E" stroke="#8B4513" strokeWidth="2" />
      {/* Gummy bears */}
      <ellipse cx="300" cy="172" rx="8" ry="10" fill="#FF0000" opacity="0.7" />
      <ellipse cx="120" cy="175" rx="7" ry="9" fill="#00FF00" opacity="0.7" />
      {/* Cotton candy cloud */}
      <ellipse cx="200" cy="50" rx="40" ry="20" fill="#FFB6C1" opacity="0.5" />
      <ellipse cx="220" cy="42" rx="30" ry="15" fill="#DDA0DD" opacity="0.4" />
    </>
  ),
};

export default function StoryScene({ character, setting }) {
  const palette = settingPalettes[setting.id] || settingPalettes.s1;
  const elements = settingElements[setting.id];

  return (
    <svg viewBox="0 0 420 200" style={{
      width: '100%',
      maxWidth: 500,
      borderRadius: 20,
      overflow: 'hidden',
      boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
    }}>
      {/* Sky */}
      <rect width="420" height="130" fill={palette.sky} />
      {/* Ground */}
      <rect y="130" width="420" height="70" fill={palette.ground} />

      {/* Setting-specific elements */}
      {elements && elements(palette.accent)}

      {/* Character */}
      <text
        x="210"
        y="140"
        fontSize="50"
        textAnchor="middle"
        style={{ filter: 'drop-shadow(2px 2px 2px rgba(0,0,0,0.3))' }}
      >
        {character.emoji}
      </text>
    </svg>
  );
}
