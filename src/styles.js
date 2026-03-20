export const colors = {
  characters: { primary: '#FF6B6B', light: '#FFF0F0', border: '#FF6B6B' },
  settings: { primary: '#4ECDC4', light: '#F0FFFD', border: '#4ECDC4' },
  problems: { primary: '#FFB347', light: '#FFF8F0', border: '#FFB347' },
  twists: { primary: '#9B59B6', light: '#F5F0FF', border: '#9B59B6' },
};

export const fonts = {
  heading: "'Fredoka', sans-serif",
  body: "'Nunito', sans-serif",
};

export const background = 'linear-gradient(170deg, #FFFDF5 0%, #FFF5F0 40%, #F0F8FF 100%)';

export const cardStyle = {
  background: '#fff',
  borderRadius: 24,
  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
  padding: 24,
};

export const buttonBase = {
  fontFamily: fonts.heading,
  fontWeight: 600,
  border: 'none',
  borderRadius: 20,
  cursor: 'pointer',
  transition: 'transform 0.15s, box-shadow 0.15s',
  fontSize: 18,
  padding: '14px 28px',
};

export const animationStyles = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes cookSpin {
    0% { transform: rotate(0deg) scale(1); }
    25% { transform: rotate(90deg) scale(1.1); }
    50% { transform: rotate(180deg) scale(1); }
    75% { transform: rotate(270deg) scale(1.1); }
    100% { transform: rotate(360deg) scale(1); }
  }
  @keyframes sparkle {
    0%, 100% { opacity: 0; transform: scale(0); }
    50% { opacity: 1; transform: scale(1); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: 'Nunito', sans-serif;
    background: ${background};
    min-height: 100vh;
  }
`;

export const settingPalettes = {
  s1: { bg: '#2D5F2D', sky: '#1a3a1a', ground: '#3d7a3d', accent: '#90EE90' },
  s2: { bg: '#1a6b8a', sky: '#0d4f6a', ground: '#2a8aaa', accent: '#87CEEB' },
  s3: { bg: '#6a5acd', sky: '#483D8B', ground: '#9890d0', accent: '#E6E6FA' },
  s4: { bg: '#8B7355', sky: '#87CEEB', ground: '#6B8E23', accent: '#FFD700' },
  s5: { bg: '#0a0a2e', sky: '#000022', ground: '#1a1a4e', accent: '#FFD700' },
  s6: { bg: '#FF69B4', sky: '#FFB6C1', ground: '#DDA0DD', accent: '#FFD700' },
};
