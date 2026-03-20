import { fonts, cardStyle, buttonBase, colors } from '../styles.js';

export default function BookshelfPage({ savedStories, onReadStory, onDeleteStory }) {
  if (savedStories.length === 0) {
    return (
      <div style={{
        maxWidth: 700,
        margin: '0 auto',
        padding: '40px 20px',
        textAlign: 'center',
        animation: 'fadeSlideUp 0.4s ease',
      }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>📚</div>
        <h2 style={{
          fontFamily: fonts.heading,
          fontSize: 24,
          color: '#2D3436',
          marginBottom: 8,
        }}>Your bookshelf is empty!</h2>
        <p style={{
          fontFamily: fonts.body,
          fontSize: 18,
          color: '#888',
        }}>Cook some stories and save your favorites here.</p>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: 800,
      margin: '0 auto',
      padding: '0 20px 40px',
      animation: 'fadeSlideUp 0.4s ease',
    }}>
      <h2 style={{
        fontFamily: fonts.heading,
        fontSize: 28,
        color: '#2D3436',
        marginBottom: 20,
        textAlign: 'center',
      }}>My Bookshelf 📚</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: 16,
      }}>
        {savedStories.map(story => (
          <div key={story.id} style={{
            ...cardStyle,
            padding: 18,
            borderLeft: `5px solid ${colors.characters.primary}`,
            position: 'relative',
            animation: 'fadeIn 0.3s ease',
          }}>
            <button
              onClick={() => onDeleteStory(story.id)}
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: 18,
                opacity: 0.5,
                padding: 4,
              }}
              title="Remove story"
            >🗑️</button>

            <div style={{ fontSize: 32, marginBottom: 10 }}>
              {story.character.emoji} {story.setting.emoji} {story.problem.emoji}
              {story.twist && story.twist !== 'none' && ` ${story.twist.emoji}`}
            </div>

            <p style={{
              fontFamily: fonts.body,
              fontSize: 15,
              color: '#555',
              lineHeight: 1.5,
              marginBottom: 12,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}>
              {story.storyText}
            </p>

            <button
              onClick={() => onReadStory(story)}
              style={{
                ...buttonBase,
                fontSize: 14,
                padding: '8px 20px',
                background: colors.characters.light,
                color: colors.characters.primary,
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              Read Again 📖
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
