import { useState } from 'react';
import { fonts, cardStyle, buttonBase, colors } from '../styles.js';

export default function HomePage({ savedStories, storiesCreated, onStartCooking, onViewBookshelf, onReadStory }) {
  const [parentOpen, setParentOpen] = useState(false);

  return (
    <div style={{
      maxWidth: 700,
      margin: '0 auto',
      padding: '0 20px 40px',
      animation: 'fadeSlideUp 0.4s ease',
    }}>
      {/* Hero */}
      <div style={{
        textAlign: 'center',
        padding: '30px 0',
      }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>📖🍳</div>
        <p style={{
          fontFamily: fonts.body,
          fontSize: 20,
          color: '#555',
          marginBottom: 8,
        }}>
          Pick your ingredients, cook up a story!
        </p>
        {storiesCreated > 0 && (
          <p style={{
            fontFamily: fonts.body,
            fontSize: 15,
            color: '#999',
          }}>
            You've cooked {storiesCreated} {storiesCreated === 1 ? 'story' : 'stories'} so far!
            {storiesCreated >= 3 && ' ✨ Surprise twists unlocked!'}
          </p>
        )}
      </div>

      {/* Start button */}
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <button
          onClick={onStartCooking}
          style={{
            ...buttonBase,
            background: 'linear-gradient(135deg, #FF6B6B, #FF8E53)',
            color: 'white',
            fontSize: 24,
            padding: '18px 48px',
            boxShadow: '0 4px 16px rgba(255,107,107,0.4)',
          }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          Start Cooking! 🍳
        </button>
      </div>

      {/* Bookshelf preview */}
      {savedStories.length > 0 && (
        <div style={{ marginBottom: 32 }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}>
            <h2 style={{
              fontFamily: fonts.heading,
              fontSize: 24,
              color: '#2D3436',
              margin: 0,
            }}>
              My Bookshelf 📚
            </h2>
            {savedStories.length > 3 && (
              <button
                onClick={onViewBookshelf}
                style={{
                  ...buttonBase,
                  fontSize: 14,
                  padding: '8px 16px',
                  background: colors.settings.light,
                  color: colors.settings.primary,
                }}
              >
                See all →
              </button>
            )}
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: 12,
          }}>
            {savedStories.slice(0, 3).map(story => (
              <button
                key={story.id}
                onClick={() => onReadStory(story)}
                style={{
                  ...cardStyle,
                  padding: 16,
                  borderLeft: `5px solid ${colors.characters.primary}`,
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'transform 0.15s',
                }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{ fontSize: 28, marginBottom: 8 }}>
                  {story.character.emoji} {story.setting.emoji} {story.problem.emoji}
                </div>
                <p style={{
                  fontFamily: fonts.body,
                  fontSize: 14,
                  color: '#666',
                  margin: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}>
                  {story.storyText.split('.')[0]}...
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Parent notes */}
      <div style={{
        ...cardStyle,
        borderLeft: `5px solid #9B59B6`,
        marginTop: 24,
      }}>
        <button
          onClick={() => setParentOpen(!parentOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontFamily: fonts.heading,
            fontSize: 18,
            fontWeight: 600,
            color: '#9B59B6',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            width: '100%',
          }}
        >
          👨‍👩‍👧 For Parents {parentOpen ? '▼' : '▶'}
        </button>
        {parentOpen && (
          <div style={{
            marginTop: 16,
            fontFamily: fonts.body,
            fontSize: 15,
            color: '#555',
            lineHeight: 1.7,
          }}>
            <p style={{ marginBottom: 12 }}>
              <strong>What this builds:</strong> Story Kitchen helps develop narrative thinking — understanding that stories have characters who want things, face problems, and find solutions. The remix feature teaches cause-and-effect in storytelling: change one ingredient, the whole story changes.
            </p>
            <p style={{ marginBottom: 12 }}>
              <strong>How to use it together:</strong> Read the generated story together at bedtime. Then ask: What if we changed the character? What would the Fox do differently than the Brave Girl? Let her predict before tapping Remix. The prediction is where the real thinking happens.
            </p>
            <p style={{ marginBottom: 12 }}>
              <strong>The narration connection:</strong> If she loves a story she built, encourage her to retell it in her own words — on camera, to grandparents, or to her stuffed animals. She'll naturally embellish and personalize it.
            </p>
            <p style={{ margin: 0 }}>
              <strong>Signs it's working:</strong> She predicts what will happen before reading the new story. She starts suggesting ingredients that aren't in the app. She retells stories in her own words with changes. She says "what if..." unprompted.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
