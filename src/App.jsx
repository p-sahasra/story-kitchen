import { useState, useEffect } from 'react';
import { animationStyles } from './styles.js';
import { generateStory } from './data/templates.js';
import Header from './components/Header.jsx';
import HomePage from './components/HomePage.jsx';
import KitchenPage from './components/KitchenPage.jsx';
import StoryPage from './components/StoryPage.jsx';
import BookshelfPage from './components/BookshelfPage.jsx';

const STORAGE_KEY = 'story-kitchen-state';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return null;
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) { /* ignore */ }
}

export default function App() {
  const saved = loadState();

  const [currentPage, setCurrentPage] = useState('home');
  const [savedStories, setSavedStories] = useState(saved?.savedStories || []);
  const [storiesCreated, setStoriesCreated] = useState(saved?.storiesCreated || 0);
  const [currentIngredients, setCurrentIngredients] = useState({
    character: null,
    setting: null,
    problem: null,
    twist: null,
  });
  const [currentStoryText, setCurrentStoryText] = useState('');
  const [remixMode, setRemixMode] = useState(false);
  const [remixLockedSlots, setRemixLockedSlots] = useState({});
  const [remixChange, setRemixChange] = useState(null);
  const [previousIngredients, setPreviousIngredients] = useState(null);

  // Persist to localStorage
  useEffect(() => {
    saveState({ savedStories, storiesCreated });
  }, [savedStories, storiesCreated]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    if (page === 'home') {
      setRemixMode(false);
      setRemixChange(null);
    }
  };

  const handleStartCooking = () => {
    setCurrentIngredients({ character: null, setting: null, problem: null, twist: null });
    setRemixMode(false);
    setRemixChange(null);
    setPreviousIngredients(null);
    setCurrentPage('kitchen');
  };

  const handlePickIngredient = (category, item) => {
    if (remixMode) {
      // In remix mode, allow changing one unlocked slot
      // Once an ingredient is changed, lock all others
      const prev = previousIngredients || currentIngredients;
      const changed = prev[category]?.id !== item.id;

      if (changed) {
        const catLabel = category === 'character' ? 'Character'
          : category === 'setting' ? 'Setting'
          : category === 'problem' ? 'Problem' : 'Twist';

        setRemixChange({
          category: catLabel,
          from: prev[category]?.name || 'None',
          to: item.name || 'None',
        });

        // Lock all other slots
        const locked = {};
        ['character', 'setting', 'problem', 'twist'].forEach(k => {
          if (k !== category) locked[k] = true;
        });
        setRemixLockedSlots(locked);
      }
    }

    setCurrentIngredients(prev => ({ ...prev, [category]: item }));
  };

  const handleCookStory = () => {
    const { character, setting, problem, twist } = currentIngredients;
    const twistObj = twist === 'none' ? null : twist;
    const text = generateStory(character, setting, problem, twistObj);
    setCurrentStoryText(text);
    setStoriesCreated(c => c + 1);
    setCurrentPage('story');
  };

  const handleRemix = () => {
    setPreviousIngredients({ ...currentIngredients });
    setRemixMode(true);
    setRemixLockedSlots({});
    setRemixChange(null);
    setCurrentPage('kitchen');
  };

  const handleSaveStory = () => {
    const newStory = {
      id: Date.now().toString(),
      character: currentIngredients.character,
      setting: currentIngredients.setting,
      problem: currentIngredients.problem,
      twist: currentIngredients.twist === 'none' ? null : currentIngredients.twist,
      storyText: currentStoryText,
      savedAt: new Date().toISOString(),
    };
    setSavedStories(prev => [newStory, ...prev]);
  };

  const handleDeleteStory = (id) => {
    setSavedStories(prev => prev.filter(s => s.id !== id));
  };

  const handleReadStory = (story) => {
    setCurrentIngredients({
      character: story.character,
      setting: story.setting,
      problem: story.problem,
      twist: story.twist || null,
    });
    setCurrentStoryText(story.storyText);
    setRemixChange(null);
    setCurrentPage('story');
  };

  const isSaved = savedStories.some(s =>
    s.character.id === currentIngredients.character?.id &&
    s.setting.id === currentIngredients.setting?.id &&
    s.problem.id === currentIngredients.problem?.id &&
    s.storyText === currentStoryText
  );

  return (
    <>
      <style>{animationStyles}</style>
      <div style={{ minHeight: '100vh', paddingBottom: 40 }}>
        <Header currentPage={currentPage} onNavigate={handleNavigate} />

        {currentPage === 'home' && (
          <HomePage
            savedStories={savedStories}
            storiesCreated={storiesCreated}
            onStartCooking={handleStartCooking}
            onViewBookshelf={() => setCurrentPage('bookshelf')}
            onReadStory={handleReadStory}
          />
        )}

        {currentPage === 'kitchen' && (
          <KitchenPage
            currentIngredients={currentIngredients}
            onPickIngredient={handlePickIngredient}
            onCookStory={handleCookStory}
            storiesCreated={storiesCreated}
            remixMode={remixMode}
            remixLockedSlots={remixLockedSlots}
          />
        )}

        {currentPage === 'story' && (
          <StoryPage
            storyText={currentStoryText}
            ingredients={currentIngredients}
            onRemix={handleRemix}
            onSave={handleSaveStory}
            onNewStory={handleStartCooking}
            isSaved={isSaved}
            remixChange={remixChange}
          />
        )}

        {currentPage === 'bookshelf' && (
          <BookshelfPage
            savedStories={savedStories}
            onReadStory={handleReadStory}
            onDeleteStory={handleDeleteStory}
          />
        )}
      </div>
    </>
  );
}
