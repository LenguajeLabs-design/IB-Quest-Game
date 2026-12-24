import type { RiverContent } from '../schemas/river'

/**
 * All Inquiry River wording lives here. To match your school's inquiry cycle,
 * change `word` and `meaning`; the screens update by themselves.
 * Home-language versions are in river-translations.ts.
 */
export const riverData = {
  review: {
    state: 'draft',
    note: 'Inquiry-cycle labels need checking against the wording used at school.',
  },
  topic: { id: 'ocean', name: 'The ocean', icon: '🌊', photo: 'reef-fish' },
  centralIdea: 'Our choices affect the ocean.',
  stops: [
    {
      id: 'tuning-in',
      word: 'Tuning in',
      meaning: 'Thinking about what I already know and what I wonder.',
      goal: 'Help Panda share what he knows and wonders.',
      icon: '📻',
      photo: 'reef-fish',
      hear: {
        scene: 'Panda is starting his PYPx. His topic is plastic in the ocean.',
        teacherSays: 'Today we are tuning in to our topic.',
        question: 'What should Panda do?',
        options: [
          {
            id: 'make-poster',
            text: 'Make Panda’s final poster',
            correct: false,
            feedback:
              'Not yet! The poster comes later. Tuning in is the start.',
          },
          {
            id: 'share-ideas',
            text: 'Share what Panda knows and wonders',
            correct: true,
            feedback: 'Yes! Tuning in means: What do I know? What do I wonder?',
          },
          {
            id: 'turn-on-radio',
            text: 'Turn on a radio',
            correct: false,
            feedback:
              'You can tune in a radio! But in inquiry, you tune in your brain.',
          },
        ],
      },
      sort: {
        title: 'Tune in with Panda',
        instruction: 'Read each thought. Does Panda know it, or wonder it?',
        buckets: [
          { id: 'know', label: 'I know' },
          { id: 'wonder', label: 'I wonder' },
        ],
        cards: [
          {
            photo: 'bottles-on-beach',
            id: 'beach',
            text: 'I saw plastic bottles on the beach.',
            bucketId: 'know',
            hint: 'Panda saw it himself. So he already knows it.',
          },
          {
            photo: 'litter-on-shore',
            id: 'how-enter',
            text: 'How does plastic get into the ocean?',
            bucketId: 'wonder',
            hint: 'This is a question. Panda wants to find out.',
          },
          {
            photo: 'green-turtle',
            id: 'animals-eat',
            text: 'Maybe sea animals eat plastic. I am not sure.',
            bucketId: 'wonder',
            hint: '“Maybe” and “I am not sure” tell us Panda is still wondering.',
          },
          {
            photo: 'shopping-bags',
            id: 'bags',
            text: 'Many shopping bags are made of plastic.',
            bucketId: 'know',
            hint: 'Panda is sure about this. He already knows it.',
          },
          {
            photo: 'messy-beach',
            id: 'clean',
            text: 'I want to find out who cleans the ocean.',
            bucketId: 'wonder',
            hint: '“I want to find out” means Panda does not know yet.',
          },
        ],
        done: 'Panda is tuned in! He knows some things and wonders about others.',
      },
      say: {
        prompt: 'Your teacher asks: “What are you thinking about this topic?”',
        parts: [
          {
            id: 'know',
            starter: 'I already know that',
            options: [
              {
                id: 'litter',
                text: 'some people drop litter',
                correct: true,
                feedback: 'Good start!',
              },
              {
                id: 'animals',
                text: 'many animals live in the ocean',
                correct: true,
                feedback: 'Good start!',
              },
              {
                id: 'bottles',
                text: 'many bottles are plastic',
                correct: true,
                feedback: 'Good start!',
              },
            ],
          },
          {
            id: 'wonder',
            starter: 'and I wonder',
            options: [
              {
                id: 'how',
                text: 'how plastic gets into the ocean',
                correct: true,
                feedback: 'Great wondering!',
              },
              {
                id: 'harm',
                text: 'how plastic hurts animals',
                correct: true,
                feedback: 'Great wondering!',
              },
              {
                id: 'help',
                text: 'what we can do to help',
                correct: true,
                feedback: 'Great wondering!',
              },
            ],
          },
        ],
      },
      display: {
        title: 'What I know and wonder',
        body: 'Panda pins his first ideas and questions on his display.',
      },
    },
    {
      id: 'lines-of-inquiry',
      word: 'Lines of inquiry',
      meaning: 'The smaller parts of our big idea that we investigate.',
      goal: 'Find the streams that flow from the big idea.',
      icon: '🌊',
      photo: 'river-bottles',
      hear: {
        scene:
          'Panda has a big idea now. His teacher calls it the central idea: “Our choices affect the ocean.”',
        teacherSays: 'Let’s look at our lines of inquiry.',
        question: 'What are lines of inquiry?',
        options: [
          {
            id: 'stand-in-line',
            text: 'Students standing in a line',
            correct: false,
            feedback:
              'That is a line too! But here, a line is a path for our learning.',
          },
          {
            id: 'draw-lines',
            text: 'Lines we draw on a poster',
            correct: false,
            feedback:
              'The word “line” is tricky! Here, it is a path for our learning.',
          },
          {
            id: 'smaller-parts',
            text: 'Smaller parts of the big idea to investigate',
            correct: true,
            feedback:
              'Yes! The big idea is the river. Lines of inquiry are its streams.',
          },
        ],
      },
      sort: {
        title: 'Find the streams',
        instruction:
          'Does it help us understand the big idea: “Our choices affect the ocean”?',
        buckets: [
          { id: 'fits', label: 'Yes, it is a stream' },
          { id: 'does-not-fit', label: 'No, it does not fit' },
        ],
        cards: [
          {
            id: 'causes',
            text: 'How plastic gets into the ocean',
            photo: 'litter-on-shore',
            bucketId: 'fits',
            hint: 'People’s choices put plastic there. So it fits the big idea.',
          },
          {
            photo: 'clownfish',
            id: 'favourite',
            text: 'My favourite sea animal',
            bucketId: 'does-not-fit',
            hint: 'It is fun! But it does not tell us about our choices.',
          },
          {
            id: 'effects',
            text: 'How plastic affects sea animals',
            photo: 'hawksbill-turtle',
            bucketId: 'fits',
            hint: 'It shows what our choices do to the ocean. So it fits.',
          },
          {
            photo: 'pencils',
            id: 'draw-turtle',
            text: 'How to draw a turtle',
            bucketId: 'does-not-fit',
            hint: 'Drawing is a skill. It does not explain the big idea.',
          },
          {
            id: 'actions',
            text: 'What people can do to help the ocean',
            photo: 'recycling-bins',
            bucketId: 'fits',
            hint: 'Helping is a choice we can make. So it fits the big idea.',
          },
        ],
        done: 'Three streams flow from one big idea. Those are Panda’s lines of inquiry!',
      },
      say: {
        prompt:
          'Panda finds a note: “A turtle ate a plastic bag.” Your teacher asks: “Which line of inquiry does this fit?”',
        parts: [
          {
            id: 'line',
            starter: 'It fits the line of inquiry about',
            options: [
              {
                id: 'causes',
                text: 'how plastic gets into the ocean',
                correct: false,
                feedback:
                  'The note is about a turtle. Which line is about animals?',
              },
              {
                id: 'effects',
                text: 'how plastic affects sea animals',
                correct: true,
                feedback: 'Yes, a turtle is a sea animal.',
              },
              {
                id: 'actions',
                text: 'what people can do to help',
                correct: false,
                feedback:
                  'Nobody is helping in this note. Which line is about animals?',
              },
            ],
          },
          {
            id: 'because',
            starter: 'because',
            options: [
              {
                id: 'happened',
                text: 'it shows what happened to a turtle',
                correct: true,
                feedback: 'Great reason!',
              },
              {
                id: 'like',
                text: 'I like turtles',
                correct: false,
                feedback:
                  'Turtles are great! But say how the note fits the line.',
              },
            ],
          },
        ],
      },
      display: {
        title: 'My three lines of inquiry',
        body: 'Panda adds his big idea and its three streams to his display.',
      },
    },
    {
      id: 'sorting-out',
      word: 'Sorting out',
      meaning: 'Grouping my information to see what it tells me.',
      goal: 'Help Panda group his messy notes.',
      icon: '🗂️',
      photo: 'bottles-on-beach',
      hear: {
        scene:
          'Panda has read books and asked people questions. Now he has lots of messy notes!',
        teacherSays:
          'You have lots of information. It is time for sorting out.',
        question: 'What should Panda do?',
        options: [
          {
            id: 'group-notes',
            text: 'Group Panda’s notes and look for patterns',
            correct: true,
            feedback:
              'Yes! Sorting out helps us see what our information means.',
          },
          {
            id: 'tidy-room',
            text: 'Tidy up the classroom',
            correct: false,
            feedback:
              'We can sort out a messy room too! In inquiry, we sort information.',
          },
          {
            id: 'more-books',
            text: 'Look for more books',
            correct: false,
            feedback:
              'That is finding out. Panda already has lots of information.',
          },
        ],
      },
      sort: {
        title: 'Sort Panda’s notes',
        instruction: 'Which line of inquiry does each note belong to?',
        buckets: [
          { id: 'causes', label: 'How plastic gets in' },
          { id: 'effects', label: 'How it affects animals' },
          { id: 'actions', label: 'What people can do' },
        ],
        cards: [
          {
            photo: 'wet-street',
            id: 'rain',
            text: 'Rain can wash litter into rivers.',
            bucketId: 'causes',
            hint: 'Rivers go to the ocean. So this is about how plastic gets in.',
          },
          {
            photo: 'turtle-face',
            id: 'turtles',
            text: 'Some turtles eat plastic bags.',
            bucketId: 'effects',
            hint: 'Look for the animal in this note.',
          },
          {
            photo: 'reusable-bottles',
            id: 'bottle',
            text: 'We can use a bottle again and again.',
            bucketId: 'actions',
            hint: '“We can…” tells us something people can do.',
          },
          {
            photo: 'fishing-nets',
            id: 'nets',
            text: 'Fish can get stuck in old plastic nets.',
            bucketId: 'effects',
            hint: 'What happens to the fish? Look for the animal.',
          },
          {
            photo: 'river-bottles',
            id: 'rivers',
            text: 'Rivers can carry plastic to the ocean.',
            bucketId: 'causes',
            hint: 'This tells us how plastic travels to the ocean.',
          },
          {
            photo: 'beach-clean-up',
            id: 'clean-up',
            text: 'Families can join a beach clean-up.',
            bucketId: 'actions',
            hint: 'A clean-up is something people can do.',
          },
        ],
        done: 'The messy notes make sense now. That is sorting out!',
      },
      say: {
        prompt:
          'Look at two notes: “Rain can wash litter into rivers” and “Rivers can carry plastic to the ocean.” Your teacher asks: “Why did you group these?”',
        parts: [
          {
            id: 'group',
            starter: 'I put these together because they both show',
            options: [
              {
                id: 'actions',
                text: 'what people can do',
                correct: false,
                feedback: 'Look again. Are people helping in these notes?',
              },
              {
                id: 'causes',
                text: 'how plastic gets into the ocean',
                correct: true,
                feedback: 'Yes, that is what the notes share.',
              },
            ],
          },
          {
            id: 'notice',
            starter: 'I notice that',
            options: [
              {
                id: 'water',
                text: 'moving water carries plastic',
                correct: true,
                feedback: 'You found a pattern!',
              },
              {
                id: 'blue',
                text: 'the ocean is blue',
                correct: false,
                feedback: 'That is true, but these notes do not tell us that.',
              },
            ],
          },
        ],
      },
      display: {
        title: 'My sorted notes',
        body: 'Panda puts his notes in three clear groups on his display.',
      },
    },
  ],
  laterStops: [
    {
      id: 'central-idea',
      word: 'Central idea',
      meaning: 'The one big idea we are learning about.',
    },
    {
      id: 'finding-out',
      word: 'Finding out',
      meaning: 'Getting information: reading, asking, watching.',
    },
    {
      id: 'going-further',
      word: 'Going further',
      meaning: 'Following a new question more deeply.',
    },
    {
      id: 'making-conclusions',
      word: 'Making conclusions',
      meaning: 'Saying what I think now, and why.',
    },
    {
      id: 'taking-action',
      word: 'Taking action',
      meaning: 'Doing something with what I learned.',
    },
  ],
  /** Each word needs a photo, one action and things a teacher might say. */
  challenge: [
    {
      id: 'tuning-in',
      photo: 'aquarium-window',
      action: 'Share what I already know and wonder',
      teacherSays: [
        'Before we start, let’s do some tuning in.',
        'Today we are still tuning in.',
      ],
    },
    {
      id: 'central-idea',
      photo: 'glowing-bulb',
      action: 'Say the one big idea I am learning about',
      teacherSays: [
        'What is your central idea?',
        'Let’s go back to the central idea.',
      ],
    },
    {
      id: 'lines-of-inquiry',
      photo: 'watermelon-parts',
      action: 'Look at the smaller parts of the big idea',
      teacherSays: [
        'Let’s check our lines of inquiry.',
        'Tell me about your lines of inquiry.',
      ],
    },
    {
      id: 'finding-out',
      photo: 'microscope',
      action: 'Read, ask and watch to get information',
      teacherSays: [
        'This week is all about finding out.',
        'How will you do your finding out?',
      ],
    },
    {
      id: 'sorting-out',
      photo: 'sorted-market',
      action: 'Group my notes and look for patterns',
      teacherSays: [
        'Your group is ready for sorting out.',
        'Let’s spend today sorting out.',
      ],
    },
    {
      id: 'going-further',
      photo: 'deep-diver',
      action: 'Follow a new question more deeply',
      teacherSays: [
        'I think you are ready for going further.',
        'What will you do for going further?',
      ],
    },
    {
      id: 'making-conclusions',
      photo: 'whiteboard-ideas',
      action: 'Say what I think now, and why',
      teacherSays: [
        'It is time to start making conclusions.',
        'Today you will be making conclusions.',
      ],
    },
    {
      id: 'taking-action',
      photo: 'beach-clean-up',
      action: 'Use what I learned to help or change something',
      teacherSays: [
        'How will your group be taking action?',
        'Let’s plan for taking action.',
      ],
    },
  ],
  /** More notes for the games. They use the Sorting out groups. */
  gameNotes: [
    {
      id: 'wind',
      photo: 'shopping-bags',
      bucketId: 'causes',
      text: 'Wind can blow plastic bags into the sea.',
      hint: 'The wind moves the bags. So this is how plastic gets in.',
    },
    {
      id: 'waves',
      photo: 'litter-on-shore',
      bucketId: 'causes',
      text: 'Waves can pull litter off the beach.',
      hint: 'The waves move the litter. So this is how plastic gets in.',
    },
    {
      id: 'jellyfish',
      photo: 'green-turtle',
      bucketId: 'effects',
      text: 'To a turtle, a bag can look like a jellyfish.',
      hint: 'Look for the animal in this note.',
    },
    {
      id: 'seabirds',
      photo: 'messy-beach',
      bucketId: 'effects',
      text: 'Some seabirds eat small bits of plastic.',
      hint: 'What do the birds eat? This is about animals.',
    },
    {
      id: 'bins',
      photo: 'recycling-bins',
      bucketId: 'actions',
      text: 'We can put litter in the right bin.',
      hint: '“We can…” tells us something people can do.',
    },
    {
      id: 'teach',
      photo: 'pencils',
      bucketId: 'actions',
      text: 'We can make posters to teach other people.',
      hint: '“We can…” tells us something people can do.',
    },
  ],
  /** The order of the inquiry cycle in River Hop. Change it to match your school. */
  cycle: [
    { id: 'tuning-in' },
    { id: 'finding-out' },
    { id: 'sorting-out' },
    { id: 'going-further' },
    { id: 'making-conclusions' },
    { id: 'taking-action' },
  ],
} satisfies RiverContent
