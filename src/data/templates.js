// Character reaction bank: how each character responds to each problem type
// Key: `${characterId}_${problemId}` → { reaction, resolution }
const characterReactions = {
  // Brave Girl (c1) — never gives up
  c1_p1: { reaction: 'She did not give up. She looked under every rock and behind every tree.', resolution: 'She held it up and smiled. "I found you! I knew I would!"' },
  c1_p2: { reaction: 'She took a big breath and said, "I am a little scared too, but let\'s be brave!"', resolution: 'She smiled big and said, "See? We can do scary things if we try!"' },
  c1_p3: { reaction: 'She did not wait. She started to build a safe place right away. "Come help me!"', resolution: 'When the storm was over, she said, "We did it! We never gave up!"' },
  c1_p4: { reaction: 'She walked up to the two friends and said, "Stop! Let\'s fix this together."', resolution: 'She gave them both a hug and said, "Good friends don\'t stay mad."' },
  c1_p5: { reaction: 'She tried one way, then another, then another. She kept on trying!', resolution: 'She climbed through and said, "We can always find a way if we keep trying!"' },
  c1_p6: { reaction: 'They laughed at her, but she did not stop. She went to find proof.', resolution: 'She smiled and said, "I knew it was real. Now you can see it too!"' },

  // Curious Fox (c2) — asks too many questions
  c2_p1: { reaction: '"Where did it go? Who saw it last? Let\'s look for clues!" said Fox.', resolution: 'Fox smiled and said, "We asked good questions and found the answer!"' },
  c2_p2: { reaction: '"What is making you scared? Can you tell me?" Fox asked in a soft voice.', resolution: 'Fox said, "See? When we talk about it, scary things feel smaller!"' },
  c2_p3: { reaction: '"How big is the storm? Where can we hide? What do we need?" Fox asked.', resolution: 'Fox laughed and said, "Asking questions helped us stay safe!"' },
  c2_p4: { reaction: '"Wait — what did you say? And what did YOU hear?" Fox asked each friend.', resolution: 'Fox said, "We just had to ask the right question to fix it!"' },
  c2_p5: { reaction: '"Why is it blocked? Is there another way? What is on the other side?" Fox asked.', resolution: 'Fox said, "When you ask questions, you can always find a way!"' },
  c2_p6: { reaction: '"How can we show them? What will make them believe?" Fox started to look for clues.', resolution: 'Fox said, "Good questions help us find the truth!"' },

  // Silly Robot (c3) — always makes mistakes but learns
  c3_p1: { reaction: 'Robot looked in all the wrong places first — in the sky, in a shoe, even in a cup!', resolution: 'Robot beeped and said, "I got it wrong ten times, but then I got it right!"' },
  c3_p2: { reaction: 'Robot tried to help but made a loud CLANG! That scared everyone even more. Oops!', resolution: 'Robot said, "Oops! But being silly made the scary thing go away!"' },
  c3_p3: { reaction: 'Robot tried to build a roof but put it on upside down. Then sideways. Then — yes! Right!', resolution: 'Robot said, "I messed up two times, but the third time I got it!"' },
  c3_p4: { reaction: 'Robot tried to help but mixed up their names and said the wrong things. Oh no!', resolution: 'Robot said, "My mistakes helped me learn what you really meant!"' },
  c3_p5: { reaction: 'Robot tried to go through the wall (BONK!), over it (CRASH!), and under it (STUCK!).', resolution: 'Robot said, "I found the way! It just took a few bonks!"' },
  c3_p6: { reaction: 'Robot built a finding machine, but it kept beeping at the wrong things!', resolution: 'Robot said, "My mistakes helped me find the right answer! Beep boop yay!"' },

  // Wise Owl (c4) — knows a lot but talks in riddles
  c4_p1: { reaction: 'Owl closed her eyes and said, "What is lost is not always gone. Look where the shadow is."', resolution: 'Owl winked and said, "The answer was here all along. You just had to look a new way."' },
  c4_p2: { reaction: 'Owl said softly, "Fear is like a shadow. It gets big when you run. But turn around, and it gets small."', resolution: 'Owl said, "You turned around and faced it. That was so brave!"' },
  c4_p3: { reaction: '"Listen to the storm," Owl said. "It is trying to tell us what to do."', resolution: 'Owl said, "Good job. You knew when to stay strong and when to bend."' },
  c4_p4: { reaction: 'Owl said, "You have two ears and one mouth. Try to listen more than you talk."', resolution: 'Owl smiled and said, "The best thing you can do for a friend is listen."' },
  c4_p5: { reaction: '"The long way and the short way sometimes end up in the same place," Owl said.', resolution: 'Owl said, "A blocked path just teaches you to find a better one."' },
  c4_p6: { reaction: '"The truth is like a star," Owl said. "You cannot hold it, but it shows you the way."', resolution: 'Owl said, "You did not need them to believe. You just had to believe in you."' },

  // Tiny Dragon (c5) — small but has a big heart
  c5_p1: { reaction: 'Dragon was tiny, but had a big heart. "I will find it! I will help!"', resolution: 'Dragon puffed a tiny flame and said, "A big heart can find anything!"' },
  c5_p2: { reaction: 'Tiny Dragon was scared too, but gave a big hug anyway. "We will be brave together."', resolution: 'Dragon said, "I am small, but my heart is big enough for both of us!"' },
  c5_p3: { reaction: 'Tiny Dragon spread their little wings wide, trying to keep everyone safe from the wind.', resolution: 'Dragon said, "I am small, but I will always keep my friends safe!"' },
  c5_p4: { reaction: 'Dragon flew between the two friends and said, "Please stop! It makes me sad when friends fight."', resolution: 'Dragon said, "A big heart has room for everyone!"' },
  c5_p5: { reaction: 'Dragon was too small to move the big rocks, but found a tiny crack to squeeze through!', resolution: 'Dragon called back, "Being small is my super power! I found the way!"' },
  c5_p6: { reaction: 'Dragon was sad that no one believed, but kept trying with all of their big heart.', resolution: 'Dragon said, "I am tiny, but my truth is big — and now you can all see it!"' },

  // Friendly Ghost (c6) — lonely and wants a friend
  c6_p1: { reaction: 'Ghost knew what it felt like to be lost. "I will help — no one should feel lost."', resolution: 'Ghost said, "I helped find something AND I made a friend! Best day ever!"' },
  c6_p2: { reaction: '"I know what it is like to be scared and alone," Ghost said softly. "I will stay with you."', resolution: 'Ghost said, "We are not scared anymore — because now we have each other!"' },
  c6_p3: { reaction: 'Ghost floated around and brought everyone together. "No one should be alone in a storm!"', resolution: 'Ghost smiled and said, "The best safe place is being with friends!"' },
  c6_p4: { reaction: '"Please don\'t fight," Ghost said. "Being alone is so much worse than being wrong."', resolution: 'Ghost said, "Friends are the best thing ever. I know because I looked for them everywhere!"' },
  c6_p5: { reaction: 'Ghost could float right through the wall! "Follow me — I will find a way for all of us!"', resolution: 'Ghost said, "I got to help! That is what friends do, right?"' },
  c6_p6: { reaction: 'Ghost knew how it felt — no one ever believed in Ghost either. "I believe you. Let\'s show them together."', resolution: 'Ghost said, "When someone believes in you, you can do anything!"' },

  // Magic Cat (c7) — can talk but only when nobody expects it
  c7_p1: { reaction: 'Everyone looked and looked. Then Cat said, "It is behind you." Everyone jumped!', resolution: 'Cat purred and said, "Sometimes the answer shows up when you stop looking so hard."' },
  c7_p2: { reaction: 'Just when everyone was most scared, Cat said, "Don\'t worry. I am here." Everyone gasped!', resolution: 'Cat said, "Brave words come when you need them most."' },
  c7_p3: { reaction: 'The wind blew hard. Then Cat said, "Quick, follow me — I know a safe spot."', resolution: 'Cat said, "I only talk when it really matters — and keeping friends safe matters."' },
  c7_p4: { reaction: 'The friends were yelling. Then Cat spoke. Everyone went quiet — Cat NEVER talks! "Please listen to each other."', resolution: 'Cat said, "Sometimes a quiet voice says the most important thing."' },
  c7_p5: { reaction: 'Everyone was stuck. Then Cat said, "There is a tunnel behind those rocks."', resolution: 'Cat purred and said, "I save my words for when they really count."' },
  c7_p6: { reaction: 'No one believed the story. Then Cat walked up and said, "It is true. I saw it too." Wow!', resolution: 'Cat said, "I do not talk much — so when I do, everyone knows I mean it."' },

  // Little Chef (c8) — can fix anything with food
  c8_p1: { reaction: 'Chef baked a batch of "finding cookies" — each one shaped like an arrow to show the way!', resolution: 'Chef said, "You can find anything with the right recipe!"' },
  c8_p2: { reaction: 'Chef made a warm cup of "brave cocoa" and gave it to the scared friend.', resolution: 'Chef said, "A warm drink and a warm heart can fix any fear!"' },
  c8_p3: { reaction: 'Chef made the biggest pot of soup ever — enough to keep everyone warm in the storm.', resolution: 'Chef said, "A yummy meal brings everyone together, even in a storm!"' },
  c8_p4: { reaction: 'Chef baked two "sorry cakes" — one for each friend — with frosting that said "Friends."', resolution: 'Chef said, "Food brings people to the same table — and that is where friends sit!"' },
  c8_p5: { reaction: 'Chef made a trail of bread crumbs that led to a new path!', resolution: 'Chef said, "When one way is blocked, follow the crumbs to the next one!"' },
  c8_p6: { reaction: 'Chef cooked a yummy dish using the thing no one believed was real — and it tasted so good!', resolution: 'Chef said, "Now that you tasted it, do you believe me?"' },
};

// Setting-specific scene openers and props
const settingDetails = {
  s1: {
    opener: (name) => `${name} woke up in the Magic Forest where glowing mushrooms lit the path`,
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
    opener: (name) => `${name} was visiting Grandma\'s Village, where the garden always had secrets`,
    prop1: 'the old garden', prop2: 'the wishing well', prop3: 'a basket of warm bread',
    discovery: 'near the wishing well', helper: 'A tiny ladybug',
  },
  s5: {
    opener: (name) => `${name} was floating through the Space Station, pressing all the blinky buttons`,
    prop1: 'the blinky buttons', prop2: 'a big window full of stars', prop3: 'a friendly computer',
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
    `${char.emoji} ${sd.opener(char.name)} and saw something strange — ${sd.prop1} were gone!`,
    `"Oh no! Where did they go?" everyone said. Without ${sd.prop1}, everything felt wrong.`,
    cr.reaction,
    `${sd.helper} said, "Look ${sd.discovery}!" And there it was, safe and sound!`,
    cr.resolution,
  ],
  p2: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} when a small voice said, "I am scared!"`,
    `It came from behind ${sd.prop2}. Something had scared a little creature there.`,
    cr.reaction,
    `Slowly, the scared little creature came out and saw ${char.name}'s kind face. The fear started to go away.`,
    cr.resolution,
  ],
  p3: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} when dark clouds came and the wind started to blow.`,
    `"A big storm is coming!" someone said. Everyone looked for a safe place near ${sd.prop2}.`,
    cr.reaction,
    `They all stayed close together ${sd.discovery}, warm and safe, as the storm went past.`,
    cr.resolution,
  ],
  p4: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} and found two friends fighting near ${sd.prop2}.`,
    `"You took my turn!" said one. "No, you took mine!" said the other. They would not even look at each other.`,
    cr.reaction,
    `The two friends looked at each other, and slowly, they both started to smile.`,
    cr.resolution,
  ],
  p5: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} but when it was time to go home, the path was blocked!`,
    `Big rocks and vines covered the way. There was no way through past ${sd.prop3}.`,
    cr.reaction,
    `${sd.helper} showed them a secret way ${sd.discovery} that no one had seen before!`,
    cr.resolution,
  ],
  p6: (char, sd, cr) => [
    `${char.emoji} ${sd.opener(char.name)} and saw something amazing near ${sd.prop3} — something no one had ever seen before!`,
    `${char.name} ran to tell everyone, but they all shook their heads. "No way!" they said.`,
    cr.reaction,
    `At last, everyone came to look ${sd.discovery} and saw it with their own eyes. It WAS real!`,
    cr.resolution,
  ],
};

// Twist modifiers — replace the last 1-2 sentences
const twistModifiers = {
  t1: (sentences, char) => {
    const modified = [...sentences];
    modified[4] = `Then ${char.name} blinked... and woke up in bed! "Was it a dream?" But look — there was ${char.emoji === '🦊' ? 'a golden leaf' : 'a tiny sparkle'} on the pillow. ${char.name} said, "It WAS real!"`;
    return modified;
  },
  t2: (sentences, char, sd) => {
    const modified = [...sentences];
    modified[3] = `Just when things looked bad, a surprise ${sd.helper.toLowerCase().includes('a ') ? sd.helper.slice(2) : 'helper'} showed up and helped them find the way!`;
    return modified;
  },
  t3: (sentences, char) => {
    const modified = [...sentences];
    modified[4] = `${char.name} looked around and saw something cool — the problem had taught them something good! ${char.name} said, "This was not a problem at all — it was a gift!"`;
    return modified;
  },
  t4: (sentences, char) => {
    const modified = [...sentences];
    modified[4] = `Then something funny happened — ${char.name} looked in a mirror and saw who had caused all the trouble. It was... ${char.name}! "${char.emoji} Oh! It was ME the whole time!" ${char.name} laughed and fixed everything.`;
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
    return `${character.emoji} ${character.name} went on a big adventure in the ${setting.name}. Something went wrong — ${problem.tension}! But ${character.name}, who ${character.trait}, found a way to save the day. ${character.name} said, "We did it!"`;
  }

  let sentences = arcFn(character, sd, cr);

  if (twist && twistModifiers[twist.id]) {
    sentences = twistModifiers[twist.id](sentences, character, sd);
  }

  return sentences.join(' ');
}
