// Character reaction bank: how each character responds to each problem type
// Key: `${characterId}_${problemId}` → { reaction, resolution }
const characterReactions = {
  // Brave Girl (c1) — never gives up
  c1_p1: { reaction: 'She didn\'t give up. She searched under every rock and behind every corner.', resolution: 'She held it up and smiled, "I knew I\'d find you if I kept looking!"' },
  c1_p2: { reaction: 'She took a deep breath and said, "I\'m scared too, but I won\'t stop."', resolution: 'She stood tall and said, "Being brave doesn\'t mean you\'re not scared — it means you keep going!"' },
  c1_p3: { reaction: 'She didn\'t wait. She started building shelter right away, calling everyone to help.', resolution: 'When the storm passed, she grinned and said, "We made it because we didn\'t give up!"' },
  c1_p4: { reaction: 'She stepped between the two friends and said, "I won\'t give up on you two."', resolution: 'She hugged them both and said, "Real friends don\'t give up on each other."' },
  c1_p5: { reaction: 'She tried one path, then another, then another — she never stopped trying.', resolution: 'She climbed through and said, "There\'s always a way if you keep looking!"' },
  c1_p6: { reaction: 'She didn\'t give up when they laughed. She set out to find proof.', resolution: 'She grinned and said, "I knew it was real. I just had to show you!"' },

  // Curious Fox (c2) — asks too many questions
  c2_p1: { reaction: '"Why did it disappear? Where was it last? Who saw it?" Fox asked everyone.', resolution: 'Fox smiled and said, "The right question always leads to the right answer!"' },
  c2_p2: { reaction: '"What exactly are you scared of? Why? When did it start?" Fox asked gently.', resolution: 'Fox said, "See? When you ask enough questions, scary things get smaller!"' },
  c2_p3: { reaction: '"How strong is the storm? What can we use? Where is the safest spot?" Fox wondered.', resolution: 'Fox laughed and said, "Asking questions saved us — every question was a clue!"' },
  c2_p4: { reaction: '"Wait — what did you ACTUALLY say? And what did YOU hear?" Fox asked each friend.', resolution: 'Fox said, "All it took was the right question to fix everything!"' },
  c2_p5: { reaction: '"Why is it blocked? What\'s on the other side? Is there another way around?" Fox asked.', resolution: 'Fox said, "Curiosity always finds a way — you just have to ask!"' },
  c2_p6: { reaction: '"How can we prove it? What evidence would convince them?" Fox started investigating.', resolution: 'Fox said, "Questions are the best proof — they lead you to the truth!"' },

  // Silly Robot (c3) — always makes mistakes but learns
  c3_p1: { reaction: 'Robot looked in all the wrong places first — in the sky, inside a shoe, even in a teacup.', resolution: 'Robot beeped happily and said, "I made ten mistakes, but mistake eleven was perfect!"' },
  c3_p2: { reaction: 'Robot tried to help but accidentally made a loud CLANG that scared everyone even more.', resolution: 'Robot said, "Oops! But I learned — sometimes being silly makes the scary go away!"' },
  c3_p3: { reaction: 'Robot tried to build a roof but put it on upside down. Then sideways. Then finally — right!', resolution: 'Robot said, "Third time\'s the charm! Every mistake taught me something!"' },
  c3_p4: { reaction: 'Robot tried to help but mixed up their names and said the wrong things — making it worse at first.', resolution: 'Robot said, "Sorry I messed up! But messing up helped me learn what you really meant!"' },
  c3_p5: { reaction: 'Robot tried to go through the wall (BONK), over it (CRASH), and under it (STUCK).', resolution: 'Robot giggled and said, "I found the way! It just took a few bonks to figure out!"' },
  c3_p6: { reaction: 'Robot tried to prove it by building a detector, but it kept beeping at the wrong things.', resolution: 'Robot said, "My mistakes finally led to something right! Beep boop hooray!"' },

  // Wise Owl (c4) — knows a lot but talks in riddles
  c4_p1: { reaction: 'Owl closed her eyes and said, "What is lost is not always gone — look where the shadow falls."', resolution: 'Owl winked and said, "The answer was always there. You just needed to see differently."' },
  c4_p2: { reaction: 'Owl whispered a riddle: "Fear is a shadow — it grows when you run and shrinks when you turn around."', resolution: 'Owl said softly, "You solved the riddle of courage. You turned around and faced it."' },
  c4_p3: { reaction: '"The storm speaks, if you listen," Owl said. "Ask what it needs, not what you fear."', resolution: 'Owl nodded and said, "Wisdom is knowing when to stand firm and when to bend."' },
  c4_p4: { reaction: 'Owl said, "Two ears, one mouth — listen twice as much as you speak."', resolution: 'Owl smiled and said, "The wisest thing you can do for a friend is truly listen."' },
  c4_p5: { reaction: '"The longest path and the shortest path sometimes end in the same place," Owl said mysteriously.', resolution: 'Owl said, "Every blocked path teaches you to find a better one."' },
  c4_p6: { reaction: '"Truth is like a star," Owl said. "You cannot touch it, but it guides your way."', resolution: 'Owl said, "You didn\'t need them to believe. You needed to believe in yourself."' },

  // Tiny Dragon (c5) — small but has a big heart
  c5_p1: { reaction: 'Even though Dragon was tiny, their heart burned bright. "I\'ll find it! I\'ll help!"', resolution: 'Dragon puffed a tiny flame of joy and said, "A big heart can find anything!"' },
  c5_p2: { reaction: 'Tiny Dragon was scared too, but hugged the frightened friend anyway. "We\'ll be brave together."', resolution: 'Dragon said, "I\'m small, but my heart is big enough for both of us!"' },
  c5_p3: { reaction: 'Tiny Dragon spread their small wings wide, trying to shield everyone from the wind.', resolution: 'Dragon said, "I may be small, but I\'ll always try to protect my friends!"' },
  c5_p4: { reaction: 'Dragon flew between the two friends and said, "Please stop! My heart hurts when friends fight."', resolution: 'Dragon said, "A big heart means there\'s room for everyone!"' },
  c5_p5: { reaction: 'Dragon was too small to move the big rocks, but found a tiny crack to squeeze through.', resolution: 'Dragon called back, "Being small is a superpower! I found the way!"' },
  c5_p6: { reaction: 'Dragon was hurt that no one believed, but kept trying with all of their big heart.', resolution: 'Dragon said, "I\'m tiny, but my truth is big — and now everyone can see it!"' },

  // Friendly Ghost (c6) — lonely and wants a friend
  c6_p1: { reaction: 'Ghost knew what it felt like to be missing. "I\'ll help — no one should feel lost."', resolution: 'Ghost said happily, "I helped find something AND found a friend! Best day ever!"' },
  c6_p2: { reaction: '"I know about being scared and alone," Ghost said softly. "Let me stay with you."', resolution: 'Ghost said, "We\'re not scared anymore — because now we have each other!"' },
  c6_p3: { reaction: 'Ghost floated around gathering everyone together. "No one should weather a storm alone!"', resolution: 'Ghost smiled and said, "The best shelter is having friends beside you!"' },
  c6_p4: { reaction: '"Please don\'t fight," Ghost whispered. "Being alone is much worse than being wrong."', resolution: 'Ghost said, "Friendship is the most precious thing. I should know — I looked for it everywhere!"' },
  c6_p5: { reaction: 'Ghost could float through the wall! "Follow me — I\'ll find a way for all of us!"', resolution: 'Ghost said, "I finally get to help! That\'s what friends do, right?"' },
  c6_p6: { reaction: 'Ghost understood — no one ever believed in Ghost either. "I believe you. Let\'s prove it together."', resolution: 'Ghost said, "When someone believes in you, anything is possible!"' },

  // Magic Cat (c7) — can talk but only when nobody expects it
  c7_p1: { reaction: 'Everyone searched quietly. Then suddenly, Cat spoke: "It\'s behind you." Everyone jumped!', resolution: 'Cat purred and said, "Sometimes the answer shows up when you stop looking so hard."' },
  c7_p2: { reaction: 'Just when fear was strongest, Cat suddenly spoke: "Don\'t worry. I\'m here." Everyone gasped!', resolution: 'Cat said, "The bravest words come when you least expect them."' },
  c7_p3: { reaction: 'As the wind howled, Cat surprised everyone by saying, "Quick, follow me — I know a safe spot."', resolution: 'Cat said, "I only talk when it really matters — and keeping friends safe matters."' },
  c7_p4: { reaction: 'The friends were yelling. Then Cat spoke. The room went silent — Cat NEVER talks! "Please listen to each other."', resolution: 'Cat said, "Sometimes the quietest voice says the most important thing."' },
  c7_p5: { reaction: 'Everyone was stuck. Then Cat looked up and said clearly, "There\'s a tunnel behind those rocks."', resolution: 'Cat purred and said, "I save my words for when they really count."' },
  c7_p6: { reaction: 'No one believed the story. Then Cat walked up and said, "It\'s true. I saw it too." Jaws dropped.', resolution: 'Cat said, "My words are rare — so when I speak, everyone knows it\'s real."' },

  // Little Chef (c8) — can fix anything with food
  c8_p1: { reaction: 'Chef baked a batch of "finding cookies" — each one shaped like an arrow pointing the way.', resolution: 'Chef said, "Everything can be found with the right recipe!"' },
  c8_p2: { reaction: 'Chef quickly made warm "courage cocoa" and handed a cup to the scared friend.', resolution: 'Chef said, "A warm drink and a warm heart can fix any fear!"' },
  c8_p3: { reaction: 'Chef started cooking the biggest pot of soup ever — enough to warm everyone during the storm.', resolution: 'Chef said, "A good meal brings everyone together, even in a storm!"' },
  c8_p4: { reaction: 'Chef baked two "sorry cakes" — one for each friend — with sweet frosting that said "Friends."', resolution: 'Chef said, "Food brings people to the same table — and that\'s where friendship lives!"' },
  c8_p5: { reaction: 'Chef looked at what was around and made a trail of bread crumbs leading to a new path.', resolution: 'Chef said, "When one door closes, follow the trail of crumbs to the next one!"' },
  c8_p6: { reaction: 'Chef made a special dish using the thing nobody believed was real — and it tasted amazing.', resolution: 'Chef said, "Now that you\'ve tasted it, do you believe me?"' },
};

// Setting-specific scene openers and props
const settingDetails = {
  s1: {
    opener: (name) => `${name} woke up in the Enchanted Forest where glowing mushrooms lit the path`,
    prop1: 'the glowing mushrooms', prop2: 'a talking tree', prop3: 'a hidden path',
    discovery: 'near the biggest mushroom', helper: 'A tiny firefly',
  },
  s2: {
    opener: (name) => `${name} was swimming through the Underwater Kingdom, past coral castles and friendly fish`,
    prop1: 'the coral castles', prop2: 'a wise old turtle', prop3: 'a sunken treasure chest',
    discovery: 'inside a glowing sea shell', helper: 'A friendly dolphin',
  },
  s3: {
    opener: (name) => `${name} was walking across a rainbow bridge in Cloud City, high above the world`,
    prop1: 'the floating islands', prop2: 'the soft clouds', prop3: 'a wind chime tower',
    discovery: 'behind the fluffiest cloud', helper: 'A gentle breeze',
  },
  s4: {
    opener: (name) => `${name} was visiting Grandma\'s Village, where the garden always held secrets`,
    prop1: 'the old garden', prop2: 'the wishing well', prop3: 'a basket of warm bread',
    discovery: 'near the wishing well', helper: 'A tiny ladybug',
  },
  s5: {
    opener: (name) => `${name} was floating through the Space Station, pressing all the blinking buttons`,
    prop1: 'the blinking buttons', prop2: 'a big window full of stars', prop3: 'a friendly computer',
    discovery: 'behind the control panel', helper: 'The ship\'s friendly computer',
  },
  s6: {
    opener: (name) => `${name} was skipping across Candy Mountain, where chocolate rivers flowed everywhere`,
    prop1: 'the cookie bridges', prop2: 'the gummy bear trees', prop3: 'a lollipop flower garden',
    discovery: 'under a gumdrop hill', helper: 'A little gummy bear',
  },
};

// Problem arc templates — 5 beats each
// Uses: character (obj), setting details (obj), reaction/resolution from bank
const problemArcs = {
  p1: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} and noticed something strange — ${sd.prop1} had disappeared!`,
    `"Oh no! Where did it go?" everyone wondered. Without ${sd.prop1}, everything felt wrong.`,
    cr.reaction,
    `${sd.helper} whispered, "Look ${sd.discovery}!" And there it was, safe and sound.`,
    cr.resolution,
  ],
  p2: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} when a small voice cried out, "I\'m scared!"`,
    `It was coming from behind ${sd.prop2}. Something had frightened a little creature there.`,
    cr.reaction,
    `Slowly, the scared little creature peeked out, seeing ${char.name}\'s kind face. The fear started to melt away.`,
    cr.resolution,
  ],
  p3: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} when dark clouds rolled in and the wind began to howl.`,
    `"A big storm is coming!" someone shouted. Everyone looked around for shelter near ${sd.prop2}.`,
    cr.reaction,
    `They huddled together ${sd.discovery}, warm and safe, listening to the storm pass overhead.`,
    cr.resolution,
  ],
  p4: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} and found two friends arguing loudly near ${sd.prop2}.`,
    `"You took my turn!" said one. "No, you took mine!" said the other. They wouldn\'t even look at each other.`,
    cr.reaction,
    `The two friends looked at each other, and slowly, small smiles appeared on their faces.`,
    cr.resolution,
  ],
  p5: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} but when it was time to go home, the path was completely blocked!`,
    `Big rocks and tangly vines covered the way. There was no way through past ${sd.prop3}.`,
    cr.reaction,
    `${sd.helper} showed them a secret way ${sd.discovery} that no one had noticed before.`,
    cr.resolution,
  ],
  p6: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} and spotted something amazing near ${sd.prop3} — something nobody had ever seen before!`,
    `${char.name} ran to tell everyone, but they all shook their heads. "That\'s impossible!" they said.`,
    cr.reaction,
    `Finally, everyone gathered ${sd.discovery} and saw it with their own eyes. It WAS real!`,
    cr.resolution,
  ],
};

// Twist modifiers — replace the last 1-2 sentences
const twistModifiers = {
  t1: (sentences, char) => {
    const modified = [...sentences];
    modified[4] = `Then ${char.name} blinked... and woke up in bed. "Was it a dream?" But look — there was ${char.emoji === '🦊' ? 'a golden leaf' : 'a tiny sparkle'} on the pillow. ${char.name} whispered, "It WAS real!"`;
    return modified;
  },
  t2: (sentences, char, sd) => {
    const modified = [...sentences];
    modified[3] = `Just when things seemed hopeless, a mysterious ${sd.helper.toLowerCase().includes('a ') ? sd.helper.slice(2) : 'helper'} appeared from nowhere and showed them the way.`;
    return modified;
  },
  t3: (sentences, char) => {
    const modified = [...sentences];
    modified[4] = `${char.name} looked around and realized — the problem had actually taught them something wonderful! ${char.name} said, "This wasn\'t a problem at all — it was a gift in disguise!"`;
    return modified;
  },
  t4: (sentences, char) => {
    const modified = [...sentences];
    modified[4] = `Then something magical happened — ${char.name} looked in a mirror and saw the one who had caused all the trouble. It was... ${char.name}! "${char.emoji} Oh! It was ME all along!" ${char.name} laughed and fixed everything.`;
    return modified;
  },
};

/**
 * Generate a story from chosen ingredients.
 * @param {object} character - from characters array
 * @param {object} setting - from settings array
 * @param {object} problem - from problems array
 * @param {object|null} twist - from twists array, or null
 * @returns {string} The assembled 5-sentence story
 */
export function generateStory(character, setting, problem, twist) {
  const key = `${character.id}_${problem.id}`;
  const cr = characterReactions[key];
  const sd = settingDetails[setting.id];
  const arcFn = problemArcs[problem.id];

  if (!cr || !sd || !arcFn) {
    return `${character.emoji} ${character.name} went on an amazing adventure in the ${setting.name}. Something went wrong — ${problem.tension}! But ${character.name}, who ${character.trait}, found a way to save the day. ${character.name} said, "We did it!"`;
  }

  let sentences = arcFn(character, sd, cr);

  if (twist && twistModifiers[twist.id]) {
    sentences = twistModifiers[twist.id](sentences, character, sd);
  }

  return sentences.join(' ');
}
