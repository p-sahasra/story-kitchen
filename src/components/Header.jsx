import { fonts } from '../styles.js';

export default function Header({ currentPage, onNavigate }) {
  const showBack = currentPage !== 'home';

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px 24px',
      position: 'relative',
    }}>
      {showBack && (
        <button
          onClick={() => onNavigate('home')}
          style={{
            position: 'absolute',
            left: 24,
            background: 'rgba(255,255,255,0.8)',
            border: 'none',
            borderRadius: 16,
            padding: '10px 18px',
            fontFamily: fonts.heading,
            fontWeight: 600,
            fontSize: 16,
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          }}
        >
          ← Home
        </button>
      )}
      <div style={{ textAlign: 'center' }}>
        <h1 style={{
          fontFamily: fonts.heading,
          fontSize: 36,
          fontWeight: 700,
          color: '#2D3436',
          margin: 0,
          animation: 'fadeIn 0.5s ease',
        }}>
          Story Kitchen 📖🍳
        </h1>
        <p style={{
          fontFamily: fonts.body,
          fontSize: 16,
          color: '#888',
          margin: '4px 0 0',
        }}>
          Cook up a story!
        </p>
      </div>
    </header>
  );
}
