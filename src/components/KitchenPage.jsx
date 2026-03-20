import { useState, useEffect } from 'react';
import { fonts, cardStyle, buttonBase, colors } from '../styles.js';
import { characters, settings, problems, twists } from '../data/ingredients.js';
import IngredientCard from './IngredientCard.jsx';

const steps = [
  { key: 'character', label: 'Pick your character! 👧🦊🤖', items: characters, color: colors.characters },
  { key: 'settings', label: 'Where does the story happen? 🌲🌊☁️', items: settings, color: colors.settings },
  { key: 'problem', label: 'What goes wrong? 🔍😨⛈️', items: problems, color: colors.problems },
  { key: 'twist', label: 'Add a surprise twist? 💭🦋🎁', items: twists, color: colors.twists },
];

export default function KitchenPage({
  currentIngredients,
  onPickIngredient,
  onCookStory,
  storiesCreated,
  remixMode,
  remixLockedSlots,
}) {
  const [cooking, setCooking] = useState(false);
  const [kitchenStep, setKitchenStep] = useState(0);

  // Determine which step to show
  useEffect(() => {
    if (remixMode) {
      setKitchenStep(0); // show all in remix mode
      return;
    }
    if (!currentIngredients.character) setKitchenStep(0);
    else if (!currentIngredients.setting) setKitchenStep(1);
    else if (!currentIngredients.problem) setKitchenStep(2);
    else if (storiesCreated >= 3 && !currentIngredients.twist && currentIngredients.twist !== 'none') setKitchenStep(3);
    else setKitchenStep(4); // ready to cook
  }, [currentIngredients, storiesCreated, remixMode]);

  const twistsUnlocked = storiesCreated >= 3;

  const handleCook = () => {
    setCooking(true);
    setTimeout(() => {
      setCooking(false);
      onCookStory();
    }, 2500);
  };

  const handlePick = (category, item) => {
    onPickIngredient(category, item);
  };

  // Recipe card showing current picks
  const picks = [
    { label: 'Character', item: currentIngredients.character, color: colors.characters.primary },
    { label: 'Setting', item: currentIngredients.setting, color: colors.settings.primary },
    { label: 'Problem', item: currentIngredients.problem, color: colors.problems.primary },
  ];
  if (twistsUnlocked && currentIngredients.twist && currentIngredients.twist !== 'none') {
    picks.push({ label: 'Twist', item: currentIngredients.twist, color: colors.twists.primary });
  }

  if (cooking) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px 20px',
        animation: 'fadeIn 0.3s ease',
      }}>
        <div style={{
          fontSize: 80,
          animation: 'cookSpin 1s linear infinite',
          marginBottom: 24,
        }}>🍳</div>
        <p style={{
          fontFamily: fonts.heading,
          fontSize: 28,
          color: '#FF6B6B',
          marginBottom: 12,
        }}>Cooking your story...</p>
        <div style={{ fontSize: 32 }}>
          {['✨', '🌟', '💫', '⭐'].map((s, i) => (
            <span key={i} style={{
              display: 'inline-block',
              animation: `sparkle 0.8s ease ${i * 0.2}s infinite`,
              margin: '0 4px',
            }}>{s}</span>
          ))}
        </div>
      </div>
    );
  }

  const isReady = currentIngredients.character && currentIngredients.setting && currentIngredients.problem;

  return (
    <div style={{
      maxWidth: 800,
      margin: '0 auto',
      padding: '0 20px 40px',
      animation: 'fadeSlideUp 0.4s ease',
    }}>
      {/* Recipe card */}
      {(currentIngredients.character || currentIngredients.setting || currentIngredients.problem) && (
        <div style={{
          ...cardStyle,
          padding: 16,
          marginBottom: 24,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{
            fontFamily: fonts.heading,
            fontSize: 16,
            color: '#999',
            marginRight: 8,
          }}>Recipe:</span>
          {picks.map(p => p.item && (
            <span key={p.label} style={{
              background: p.color + '15',
              borderRadius: 12,
              padding: '6px 14px',
              fontFamily: fonts.heading,
              fontSize: 15,
              color: p.color,
              fontWeight: 600,
            }}>
              {p.item.emoji} {p.item.name}
            </span>
          ))}
        </div>
      )}

      {/* Remix mode banner */}
      {remixMode && (
        <div style={{
          ...cardStyle,
          padding: 14,
          marginBottom: 20,
          background: '#FFF8F0',
          borderLeft: `5px solid ${colors.problems.primary}`,
          textAlign: 'center',
        }}>
          <p style={{
            fontFamily: fonts.heading,
            fontSize: 18,
            color: colors.problems.primary,
            margin: 0,
          }}>
            🔀 Swap ONE ingredient to change the story!
          </p>
        </div>
      )}

      {/* Ingredient steps */}
      {remixMode ? (
        // In remix mode, show all categories at once
        steps.slice(0, twistsUnlocked ? 4 : 3).map((step, idx) => {
          const catKey = step.key === 'settings' ? 'setting' : step.key;
          const isLocked = remixLockedSlots && remixLockedSlots[catKey];
          return (
            <div key={step.key} style={{ marginBottom: 28, animation: `fadeSlideUp 0.4s ease ${idx * 0.1}s both` }}>
              <h2 style={{
                fontFamily: fonts.heading,
                fontSize: 22,
                color: step.color.primary,
                marginBottom: 14,
              }}>{step.label}</h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                gap: 12,
              }}>
                {step.items.map(item => (
                  <IngredientCard
                    key={item.id}
                    item={item}
                    color={step.color.primary}
                    isSelected={currentIngredients[catKey]?.id === item.id}
                    isLocked={isLocked}
                    onClick={() => !isLocked && handlePick(catKey, item)}
                  />
                ))}
              </div>
            </div>
          );
        })
      ) : (
        // Normal step-by-step mode
        steps.slice(0, twistsUnlocked ? 4 : 3).map((step, idx) => {
          if (idx > kitchenStep) return null;
          const catKey = step.key === 'settings' ? 'setting' : step.key;
          const isCurrentStep = idx === kitchenStep;

          return (
            <div key={step.key} style={{
              marginBottom: 28,
              animation: isCurrentStep ? `fadeSlideUp 0.4s ease` : undefined,
              opacity: isCurrentStep ? 1 : 0.6,
            }}>
              <h2 style={{
                fontFamily: fonts.heading,
                fontSize: 22,
                color: step.color.primary,
                marginBottom: 14,
              }}>
                {currentIngredients[catKey] && !isCurrentStep
                  ? `${currentIngredients[catKey].emoji} ${currentIngredients[catKey].name} ✓`
                  : step.label}
              </h2>
              {isCurrentStep && (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                  gap: 12,
                }}>
                  {step.items.map(item => (
                    <IngredientCard
                      key={item.id}
                      item={item}
                      color={step.color.primary}
                      isSelected={currentIngredients[catKey]?.id === item.id}
                      isLocked={false}
                      onClick={() => handlePick(catKey, item)}
                    />
                  ))}
                  {step.key === 'twist' && (
                    <IngredientCard
                      item={{ id: 'none', name: 'No Twist', emoji: '➡️' }}
                      color={step.color.primary}
                      isSelected={currentIngredients.twist === 'none'}
                      isLocked={false}
                      onClick={() => handlePick('twist', 'none')}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })
      )}

      {/* Cook button */}
      {isReady && (
        <div style={{
          textAlign: 'center',
          marginTop: 20,
          animation: 'fadeSlideUp 0.4s ease',
        }}>
          <button
            onClick={handleCook}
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
            {remixMode ? 'Remix My Story! 🔀' : 'Cook My Story! 🍳'}
          </button>
        </div>
      )}
    </div>
  );
}
