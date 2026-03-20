import { fonts, cardStyle, buttonBase, colors } from '../styles.js';
import StoryScene from './StoryScene.jsx';

export default function StoryPage({
  storyText,
  ingredients,
  onRemix,
  onSave,
  onNewStory,
  isSaved,
  remixChange,
}) {
  const sentences = storyText.split(/(?<=\.\s*"|!\s*"|"\s)/g)
    .map(s => s.trim())
    .filter(s => s.length > 0);

  // If split didn't work well, fall back to period splitting
  const displaySentences = sentences.length >= 3
    ? sentences
    : storyText.split(/(?<=[.!?])\s+/).filter(s => s.length > 0);

  return (
    <div style={{
      maxWidth: 700,
      margin: '0 auto',
      padding: '0 20px 40px',
      animation: 'fadeSlideUp 0.5s ease',
    }}>
      {/* Remix change banner */}
      {remixChange && (
        <div style={{
          ...cardStyle,
          padding: 12,
          marginBottom: 16,
          background: colors.problems.light,
          borderLeft: `5px solid ${colors.problems.primary}`,
          textAlign: 'center',
        }}>
          <p style={{
            fontFamily: fonts.heading,
            fontSize: 16,
            color: colors.problems.primary,
            margin: 0,
          }}>
            🔀 You changed: {remixChange.category} from "{remixChange.from}" to "{remixChange.to}"
          </p>
        </div>
      )}

      {/* Scene illustration */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: 24,
      }}>
        <StoryScene
          character={ingredients.character}
          setting={ingredients.setting}
        />
      </div>

      {/* Ingredient badges */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 10,
        marginBottom: 20,
        flexWrap: 'wrap',
      }}>
        <span style={badgeStyle(colors.characters.primary)}>
          {ingredients.character.emoji} {ingredients.character.name}
        </span>
        <span style={badgeStyle(colors.settings.primary)}>
          {ingredients.setting.emoji} {ingredients.setting.name}
        </span>
        <span style={badgeStyle(colors.problems.primary)}>
          {ingredients.problem.emoji} {ingredients.problem.name}
        </span>
        {ingredients.twist && ingredients.twist !== 'none' && (
          <span style={badgeStyle(colors.twists.primary)}>
            {ingredients.twist.emoji} {ingredients.twist.name}
          </span>
        )}
      </div>

      {/* Story text */}
      <div style={{
        ...cardStyle,
        padding: 32,
        borderLeft: `5px solid ${colors.characters.primary}`,
        marginBottom: 28,
      }}>
        {displaySentences.map((sentence, i) => (
          <p key={i} style={{
            fontFamily: fonts.body,
            fontSize: 22,
            lineHeight: 1.8,
            color: '#2D3436',
            marginBottom: i < displaySentences.length - 1 ? 20 : 0,
            animation: `fadeSlideUp 0.4s ease ${i * 0.15}s both`,
          }}>
            {sentence}
          </p>
        ))}
      </div>

      {/* Action buttons */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'center',
      }}>
        <button
          onClick={onRemix}
          style={{
            ...buttonBase,
            background: colors.problems.light,
            color: colors.problems.primary,
            border: `2px solid ${colors.problems.primary}`,
          }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.04)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          🔀 Remix It!
        </button>
        <button
          onClick={onSave}
          disabled={isSaved}
          style={{
            ...buttonBase,
            background: isSaved ? '#E8F5E9' : colors.characters.light,
            color: isSaved ? '#66BB6A' : colors.characters.primary,
            border: `2px solid ${isSaved ? '#66BB6A' : colors.characters.primary}`,
            cursor: isSaved ? 'default' : 'pointer',
          }}
          onMouseOver={e => !isSaved && (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          {isSaved ? '✓ Saved!' : '❤️ Save to Bookshelf'}
        </button>
        <button
          onClick={onNewStory}
          style={{
            ...buttonBase,
            background: colors.settings.light,
            color: colors.settings.primary,
            border: `2px solid ${colors.settings.primary}`,
          }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.04)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          🍳 New Story!
        </button>
      </div>
    </div>
  );
}

function badgeStyle(color) {
  return {
    background: color + '15',
    borderRadius: 14,
    padding: '6px 14px',
    fontFamily: fonts.heading,
    fontSize: 14,
    color: color,
    fontWeight: 600,
  };
}
