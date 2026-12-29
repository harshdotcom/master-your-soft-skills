// The order of the course.
import { existsSync } from 'node:fs';
export const site = { title: 'Master Your Soft Skills' };
export const parts = [
  { id: 'start', dir: '0-start', title: 'Before you start', lessons: ['why', 'how-to-use', 'evidence'] },
  { id: 'people', dir: '1-people', n: 1, title: 'Human psychology', short: 'Read people without guessing.', blurb: 'How attention, memory, feeling and company shape what people do, and why asking beats guessing.',
    lessons: ['two-speeds', 'attention', 'memory', 'judging-others', 'emotion', 'needs', 'personality', 'shortcuts', 'groups', 'ask-people', 'reading-claims'] },
  { id: 'story', dir: '2-story', n: 2, title: 'Storytelling', short: 'Make them lean in.', blurb: 'Find true stories in ordinary days, give them a shape, and tell them in a minute without losing the room.',
    lessons: ['what-a-story-is', 'five-beats', 'find-stories', 'one-scene', 'curiosity', 'open-and-close', 'pace-and-pause', 'cut-to-a-minute', 'stories-at-work', 'keep-it-true'] },
  { id: 'speaking', dir: '3-speaking', n: 3, title: 'What to say, and what to leave unsaid', short: 'Know when to stop.', blurb: 'The judgement part of speaking: listening, questions, feedback, refusals, apologies, bad news and useful silence.',
    lessons: ['before-you-speak', 'listening', 'better-questions', 'small-talk', 'unsaid', 'when-upset', 'feedback', 'disagreeing', 'saying-no', 'apology', 'bad-news', 'absent-people', 'messages', 'nerves'] },
  { id: 'influence', dir: '4-influence', n: 4, title: 'Ethical influence', short: 'Win the yes they keep.', blurb: 'Persuasion that people would thank you for, the evidence behind the famous tricks, and how to resist pressure.',
    lessons: ['the-line', 'trust', 'ask-directly', 'give-first', 'norms', 'famous-tricks', 'change-a-mind', 'make-the-case', 'negotiation', 'resist'] },
  { id: 'truth', dir: '5-truth', n: 5, title: 'Truth, lies and tact', short: 'Be honest. Be kind. Be hard to fool.', blurb: 'Why people lie, why the famous tells fail, what works better, and how to say hard things truthfully and gently.',
    lessons: ['why-people-lie', 'no-pinocchio', 'better-than-watching', 'raise-a-doubt', 'scams', 'kind-truth', 'private-not-false', 'misleading-truths', 'repair-trust'] },
  { id: 'articulate', dir: '6-articulate', n: 6, title: 'Precise articulation', short: 'One thought. One sentence.', blurb: 'Turn a cloud of thought into a clear sentence, out loud, under pressure, with the right word and the right number.',
    lessons: ['point-first', 'one-sentence', 'concrete-words', 'cut-and-hedge', 'structure', 'numbers', 'explain-simply', 'voice', 'accent', 'on-your-feet', 'daily-drill'] },
  { id: 'body', dir: '7-body', n: 7, title: 'Body language', short: 'Stand like you mean it.', blurb: 'Posture, eyes, hands, distance and greeting, with the myths removed, in a room and on a screen.',
    lessons: ['seven-percent', 'posture', 'eyes', 'hands', 'face', 'distance', 'greeting', 'on-stage', 'on-camera', 'read-others'] },
  { id: 'dress', dir: '8-dress', n: 8, title: 'The gentleman’s wardrobe', short: 'Fit first. Then everything else.', blurb: 'Fit, colour, collars, knots, shoes, Indian formal wear, care and conduct: dressing well on any budget.',
    lessons: ['what-clothes-do', 'fit', 'colour', 'small-wardrobe', 'shirts', 'jacket-rules', 'tie-a-tie', 'shoes', 'indian-formal', 'heat-cloth', 'grooming', 'clothes-care', 'manners'] },
  { id: 'care', dir: '9-care', n: 9, title: 'Looking after yourself', short: 'Steady comes first.', blurb: 'Rest, stress, setbacks, self-respect and habits. General wellbeing, never a cure, with a clear line for when to get help.',
    lessons: ['get-help', 'sleep', 'move', 'calm-body', 'self-talk', 'confidence', 'setbacks', 'worry', 'phone', 'people-you-need', 'rest', 'habits'] },
];
export const refs = [['phrasebook', 'Phrasebook'], ['desk', 'Speaking desk'], ['occasions', 'What to wear'], ['plan', '30-day plan'], ['evidence-sheet', 'Evidence sheet'], ['review', 'Review questions'], ['sources', 'Sources']];
const root = new URL('../content/', import.meta.url);
export const lessonFiles = () => parts.flatMap(p => p.lessons.map((id, i) => ({ id, part: p, n: i + 1, path: new URL(`${p.dir}/${id}.md`, root) }))).filter(f => existsSync(f.path) || (console.log('missing', f.id), false));
