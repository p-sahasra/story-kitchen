import { fonts, cardStyle } from '../styles.js';

export default function IngredientCard({ item, color, isSelected, isLocked, onClick }) {
  return (
    <button
      onClick={isLocked ? undefined : onClick}
      style={{
        ...cardStyle,
        padding: 16,
        borderLeft: `5px solid ${color}`,
        cursor: isLocked ? 'not-allowed' : 'pointer',
        transition: 'transform 0.15s, box-shadow 0.15s',
        transform: isSelected ? 'scale(1.04)' : 'scale(1)',
        boxShadow: isSelected
          ? `0 4px 20px ${color}44`
          : '0 2px 12px rgba(0,0,0,0.06)',
        outline: isSelected ? `3px solid ${color}` : 'none',
        opacity: isLocked ? 0.5 : 1,
        textAlign: 'center',
        minHeight: 110,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        position: 'relative',
        border: isSelected ? `3px solid ${color}` : '1px solid transparent',
        borderLeftWidth: 5,
        borderLeftColor: color,
        borderLeftStyle: 'solid',
      }}
    >
      {isLocked && (
        <span style={{
          position: 'absolute',
          top: 8,
          right: 8,
          fontSize: 14,
        }}>🔒</span>
      )}
      <span style={{ fontSize: 40 }}>{item.emoji}</span>
      <span style={{
        fontFamily: fonts.heading,
        fontWeight: 600,
        fontSize: 16,
        color: '#2D3436',
      }}>
        {item.name}
      </span>
    </button>
  );
}
