import type { PlaceContent } from '../schemas/places'

/**
 * The words for the three places beside Inquiry River. DRAFT: the names are the
 * learner profile attributes, approaches to learning and key concepts used in
 * the PYP, but the meanings and stories are our own. Check them with a teacher.
 */
export const placesData: PlaceContent[] = [
  {
    id: 'peaks',
    name: 'Learner Profile Peaks',
    icon: '⛰️',
    wordsName: 'Learner words',
    intro: 'Who do you want to be? Meet the ten learners.',
    goal: 'Climb the mountain with Panda.',
    question: 'Which learner is this?',
    marker: '🚩',
    review: {
      state: 'draft',
      note: 'Words and stories need a check by a PYP teacher.',
    },
    trails: [
      {
        id: 'peaks-1',
        name: 'Base camp',
        icon: '🏕️',
        words: [
          {
            id: 'inquirer',
            icon: '🔍',
            photo: 'bug-in-hand',
            word: 'Inquirer',
            meaning: 'Someone who is curious and asks questions.',
            clue: 'Leo sees a strange bug. He asks, “What is it? Where does it live?”',
          },
          {
            id: 'knowledgeable',
            icon: '📚',
            photo: 'library-chair',
            word: 'Knowledgeable',
            meaning:
              'Someone who learns about many things and uses what they know.',
            clue: 'Ana has read a lot about volcanoes. She uses facts to help her group.',
          },
          {
            id: 'thinker',
            icon: '🧩',
            photo: 'chess-friends',
            word: 'Thinker',
            meaning: 'Someone who thinks carefully to solve problems.',
            clue: 'The puzzle is hard. Sam tries to work it out, step by step.',
          },
          {
            id: 'communicator',
            icon: '💬',
            photo: 'talk-to-group',
            word: 'Communicator',
            meaning: 'Someone who shares ideas well and listens to others.',
            clue: 'Mei explains her idea with words and a drawing. Then she listens to the others.',
          },
          {
            id: 'principled',
            icon: '⚖️',
            photo: 'match-handshake',
            word: 'Principled',
            meaning: 'Someone who is honest and fair.',
            clue: 'Omar breaks a rule by accident. He tells the truth about it.',
          },
        ],
      },
      {
        id: 'peaks-2',
        name: 'High camp',
        icon: '🏔️',
        words: [
          {
            id: 'open-minded',
            icon: '🚪',
            photo: 'hammock-talk',
            word: 'Open-minded',
            meaning:
              'Someone who listens to ideas that are different from their own.',
            clue: 'Eva and Ben do not agree. Eva says, “Tell me why you like your idea.”',
          },
          {
            id: 'caring',
            icon: '💛',
            photo: 'holding-hands',
            word: 'Caring',
            meaning: 'Someone who is kind and helps others.',
            clue: 'A new student is sad. Kai sits with them and helps.',
          },
          {
            id: 'risk-taker',
            icon: '🧗',
            photo: 'stepping-stones',
            word: 'Risk-taker',
            meaning: 'Someone who is brave and tries new things.',
            clue: 'Nina is nervous, but she sings on a stage for the first time.',
          },
          {
            id: 'balanced',
            icon: '🤸',
            photo: 'bike-help',
            word: 'Balanced',
            meaning: 'Someone who makes time for learning, play and rest.',
            clue: 'Tom does his homework, plays outside and goes to bed on time.',
          },
          {
            id: 'reflective',
            icon: '🪞',
            photo: 'careful-writing',
            word: 'Reflective',
            meaning:
              'Someone who thinks about what went well and what to do better.',
            clue: 'After her talk, Lily asks, “What was good? What can I change next time?”',
          },
        ],
      },
    ],
  },
  {
    id: 'lab',
    name: 'ATL Skills Lab',
    icon: '💡',
    wordsName: 'Skill words',
    intro: 'How do you learn? Try five kinds of skills.',
    goal: 'Switch on every light in the lab.',
    question: 'Which skills are we using?',
    marker: '💡',
    review: {
      state: 'draft',
      note: 'Words and stories need a check by a PYP teacher.',
    },
    trails: [
      {
        id: 'lab-1',
        name: 'Light up the lab',
        icon: '💡',
        words: [
          {
            id: 'thinking-skills',
            icon: '🧠',
            word: 'Thinking skills',
            meaning: 'Using your mind to solve problems and make ideas.',
            clue: 'We compare two answers and decide which one makes more sense.',
          },
          {
            id: 'research-skills',
            icon: '🔎',
            word: 'Research skills',
            meaning: 'Finding information and checking that it is true.',
            clue: 'We look in books and on websites. We write down where we found the facts.',
          },
          {
            id: 'communication-skills',
            icon: '🗣️',
            word: 'Communication skills',
            meaning: 'Sharing ideas by speaking, writing and listening.',
            clue: 'We practise our talk so that everyone can understand it.',
          },
          {
            id: 'social-skills',
            icon: '🤝',
            word: 'Social skills',
            meaning: 'Working well with other people.',
            clue: 'We share the jobs in our group and take turns.',
          },
          {
            id: 'self-management-skills',
            icon: '⏰',
            word: 'Self-management skills',
            meaning: 'Looking after your time, your things and your feelings.',
            clue: 'I make a plan, pack my bag and finish my work on time.',
          },
        ],
      },
    ],
  },
  {
    id: 'compass',
    name: 'Concept Compass',
    icon: '🧭',
    wordsName: 'Big ideas',
    intro: 'What can you ask? Meet seven big ideas.',
    goal: 'Light the stars and find your way.',
    question: 'Which big idea is this?',
    marker: '🌟',
    review: {
      state: 'draft',
      note: 'Words and stories need a check by a PYP teacher.',
    },
    trails: [
      {
        id: 'compass-1',
        name: 'First stars',
        icon: '🌟',
        words: [
          {
            id: 'form',
            icon: '🔷',
            word: 'Form',
            meaning: 'What is it like?',
            clue: 'We look at an animal shelter. How big is it? What is inside?',
          },
          {
            id: 'function',
            icon: '⚙️',
            word: 'Function',
            meaning: 'How does it work?',
            clue: 'We look at a recycling machine. What does each part do?',
          },
          {
            id: 'causation',
            icon: '🎯',
            word: 'Causation',
            meaning: 'Why is it like this?',
            clue: 'Some dogs have no home. What made this happen?',
          },
          {
            id: 'change',
            icon: '🦋',
            word: 'Change',
            meaning: 'How is it changing?',
            clue: 'This beach was clean ten years ago. What is different now?',
          },
        ],
      },
      {
        id: 'compass-2',
        name: 'Bright stars',
        icon: '🌌',
        words: [
          {
            id: 'connection',
            icon: '🔗',
            word: 'Connection',
            meaning: 'How is it linked to other things?',
            clue: 'Litter falls in a river. How does this touch the sea and the animals?',
          },
          {
            id: 'perspective',
            icon: '👓',
            word: 'Perspective',
            meaning: 'What do different people think?',
            clue: 'A shop owner and a cat lover talk about strays. What does each one say?',
          },
          {
            id: 'responsibility',
            icon: '🙌',
            word: 'Responsibility',
            meaning: 'What should we do?',
            clue: 'We know that litter hurts animals. What is our job now?',
          },
        ],
      },
    ],
  },
]
