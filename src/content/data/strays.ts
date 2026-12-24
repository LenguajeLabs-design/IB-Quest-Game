import type { RiverContent, RiverStopContent } from '../schemas/river'
import { riverData } from './river'

/** The word, its meaning and its goal are the same for every topic. */
function sharedWords(id: RiverStopContent['id']) {
  const stop = riverData.stops.find((item) => item.id === id)
  if (!stop) throw new Error(`Unknown stop: ${id}`)
  const { goal, icon, meaning, word } = stop
  return { goal, icon, id, meaning, word }
}

/**
 * A second PYPx topic. It teaches the same words as the ocean topic, with new
 * notes. Home-language versions are in river-translations.ts.
 */
export const straysData = {
  review: {
    state: 'draft',
    note: 'Animal facts and safety advice need checking by a teacher.',
  },
  topic: {
    id: 'strays',
    name: 'Stray animals',
    icon: '🐾',
    photo: 'stray-cats',
  },
  centralIdea: 'Our choices can change the lives of stray animals.',
  stops: [
    {
      ...sharedWords('tuning-in'),
      photo: 'stray-cats',
      hear: {
        scene:
          'Panda is starting his PYPx. His topic is stray animals. A stray is a pet animal with no home.',
        teacherSays: 'Today we are tuning in to our topic.',
        question: 'What should Panda do?',
        options: [
          {
            id: 'share-ideas',
            text: 'Share what Panda knows and wonders',
            correct: true,
            feedback: 'Yes! Tuning in means: What do I know? What do I wonder?',
          },
          {
            id: 'make-poster',
            text: 'Make Panda’s final poster',
            correct: false,
            feedback:
              'Not yet! The poster comes later. Tuning in is the start.',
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
            photo: 'street-cat',
            id: 'school-cat',
            text: 'I saw a cat living near my school.',
            bucketId: 'know',
            hint: 'Panda saw it himself. So he already knows it.',
          },
          {
            photo: 'resting-stray',
            id: 'no-home',
            text: 'Why do some dogs have no home?',
            bucketId: 'wonder',
            hint: 'This is a question. Panda wants to find out.',
          },
          {
            photo: 'bin-cat',
            id: 'bins',
            text: 'Maybe strays find food in bins. I am not sure.',
            bucketId: 'wonder',
            hint: '“Maybe” and “I am not sure” tell us Panda is still wondering.',
          },
          {
            photo: 'dog-and-bowl',
            id: 'needs',
            text: 'Dogs and cats need food and water.',
            bucketId: 'know',
            hint: 'Panda is sure about this. He already knows it.',
          },
          {
            photo: 'dog-hugs',
            id: 'helpers',
            text: 'I want to find out who helps stray animals.',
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
                id: 'homeless',
                text: 'some cats and dogs have no home',
                correct: true,
                feedback: 'Good start!',
              },
              {
                id: 'needs',
                text: 'animals need food and water',
                correct: true,
                feedback: 'Good start!',
              },
              {
                id: 'adopt',
                text: 'some people adopt pets',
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
                id: 'why',
                text: 'why animals become strays',
                correct: true,
                feedback: 'Great wondering!',
              },
              {
                id: 'safe',
                text: 'how strays stay safe',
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
      ...sharedWords('lines-of-inquiry'),
      photo: 'resting-stray',
      hear: {
        scene:
          'Panda has a big idea now. His teacher calls it the central idea: “Our choices can change the lives of stray animals.”',
        teacherSays: 'Let’s look at our lines of inquiry.',
        question: 'What are lines of inquiry?',
        options: [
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
          {
            id: 'stand-in-line',
            text: 'Students standing in a line',
            correct: false,
            feedback:
              'That is a line too! But here, a line is a path for our learning.',
          },
        ],
      },
      sort: {
        title: 'Find the streams',
        instruction:
          'Does it help us understand the big idea: “Our choices can change the lives of stray animals”?',
        buckets: [
          { id: 'fits', label: 'Yes, it is a stream' },
          { id: 'does-not-fit', label: 'No, it does not fit' },
        ],
        cards: [
          {
            photo: 'cat-carrier',
            id: 'causes',
            text: 'Why animals become strays',
            bucketId: 'fits',
            hint: 'People’s choices can leave a pet with no home. So it fits.',
          },
          {
            photo: 'husky-puppy',
            id: 'favourite',
            text: 'My favourite kind of dog',
            bucketId: 'does-not-fit',
            hint: 'It is fun! But it does not tell us about our choices.',
          },
          {
            photo: 'pencils',
            id: 'draw-cat',
            text: 'How to draw a cat',
            bucketId: 'does-not-fit',
            hint: 'Drawing is a skill. It does not explain the big idea.',
          },
          {
            photo: 'wet-dog',
            id: 'effects',
            text: 'How living on the street affects animals',
            bucketId: 'fits',
            hint: 'It shows how strays live. So it helps us understand the big idea.',
          },
          {
            photo: 'dog-hugs',
            id: 'actions',
            text: 'What people can do to help stray animals',
            bucketId: 'fits',
            hint: 'Helping is a choice we can make. So it fits the big idea.',
          },
        ],
        done: 'Three streams flow from one big idea. Those are Panda’s lines of inquiry!',
      },
      say: {
        prompt:
          'Panda finds a note: “A stray cat got sick in the cold.” Your teacher asks: “Which line of inquiry does this fit?”',
        parts: [
          {
            id: 'line',
            starter: 'It fits the line of inquiry about',
            options: [
              {
                id: 'causes',
                text: 'why animals become strays',
                correct: false,
                feedback:
                  'This cat is already a stray. What happened to it on the street?',
              },
              {
                id: 'effects',
                text: 'how living on the street affects animals',
                correct: true,
                feedback: 'Yes, the cold street made the cat sick.',
              },
              {
                id: 'actions',
                text: 'what people can do to help',
                correct: false,
                feedback: 'Nobody is helping in this note. Read it again.',
              },
            ],
          },
          {
            id: 'because',
            starter: 'because',
            options: [
              {
                id: 'like',
                text: 'I like cats',
                correct: false,
                feedback: 'Cats are great! But say how the note fits the line.',
              },
              {
                id: 'happened',
                text: 'it shows what happened to a cat',
                correct: true,
                feedback: 'Great reason!',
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
      ...sharedWords('sorting-out'),
      photo: 'street-kittens',
      hear: {
        scene:
          'Panda has read books and asked people questions. Now he has lots of messy notes!',
        teacherSays:
          'You have lots of information. It is time for sorting out.',
        question: 'What should Panda do?',
        options: [
          {
            id: 'more-books',
            text: 'Look for more books',
            correct: false,
            feedback:
              'That is finding out. Panda already has lots of information.',
          },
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
        ],
      },
      sort: {
        title: 'Sort Panda’s notes',
        instruction: 'Which line of inquiry does each note belong to?',
        buckets: [
          { id: 'causes', label: 'Why there are strays' },
          { id: 'effects', label: 'Life on the street' },
          { id: 'actions', label: 'What people can do' },
        ],
        cards: [
          {
            photo: 'shaggy-stray',
            id: 'lost',
            text: 'Some pets get lost and cannot find home.',
            bucketId: 'causes',
            hint: 'The pet had a home before. This tells us how it became a stray.',
          },
          {
            photo: 'wet-dog',
            id: 'cold',
            text: 'Cold, wet weather can make strays sick.',
            bucketId: 'effects',
            hint: 'What happens to strays outside? This is about life on the street.',
          },
          {
            photo: 'adopted-dog',
            id: 'adopt',
            text: 'Families can adopt a pet from a shelter.',
            bucketId: 'actions',
            hint: 'Adopting is something people can do.',
          },
          {
            photo: 'cat-carrier',
            id: 'moving',
            text: 'Some families move and leave a pet behind.',
            bucketId: 'causes',
            hint: 'The pet had a home before. This tells us how it became a stray.',
          },
          {
            photo: 'brown-stray',
            id: 'food',
            text: 'Strays cannot always find food.',
            bucketId: 'effects',
            hint: 'What is hard for strays? This is about life on the street.',
          },
          {
            photo: 'pet-food',
            id: 'give',
            text: 'We can give food and blankets to a shelter.',
            bucketId: 'actions',
            hint: '“We can…” tells us something people can do.',
          },
        ],
        done: 'The messy notes make sense now. That is sorting out!',
      },
      say: {
        prompt:
          'Look at two notes: “Some pets get lost and cannot find home” and “Some families move and leave a pet behind.” Your teacher asks: “Why did you group these?”',
        parts: [
          {
            id: 'group',
            starter: 'I put these together because they both show',
            options: [
              {
                id: 'causes',
                text: 'why animals become strays',
                correct: true,
                feedback: 'Yes, that is what the notes share.',
              },
              {
                id: 'actions',
                text: 'what people can do',
                correct: false,
                feedback: 'Look again. Are people helping in these notes?',
              },
            ],
          },
          {
            id: 'notice',
            starter: 'I notice that',
            options: [
              {
                id: 'size',
                text: 'dogs can be big or small',
                correct: false,
                feedback: 'That is true, but these notes do not tell us that.',
              },
              {
                id: 'pets',
                text: 'some strays were pets before',
                correct: true,
                feedback: 'You found a pattern!',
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
  laterStops: riverData.laterStops,
  challenge: riverData.challenge,
  cycle: riverData.cycle,
  gameNotes: [
    {
      id: 'name-tag',
      photo: 'dog-collar',
      bucketId: 'causes',
      text: 'Without a name tag, a lost pet may not get home.',
      hint: 'The pet is lost. This tells us how it can become a stray.',
    },
    {
      id: 'kittens',
      photo: 'street-kittens',
      bucketId: 'causes',
      text: 'Some kittens and puppies are born on the street.',
      hint: 'They never had a home. This tells us why there are more strays.',
    },
    {
      id: 'roads',
      photo: 'busy-traffic',
      bucketId: 'effects',
      text: 'Busy roads are dangerous for strays.',
      hint: 'What is hard for strays? This is about life on the street.',
    },
    {
      id: 'afraid',
      photo: 'shy-kitten',
      bucketId: 'effects',
      text: 'Some strays are afraid of people.',
      hint: 'How do these strays feel? This is about life on the street.',
    },
    {
      id: 'vets',
      photo: 'cat-at-vet',
      bucketId: 'actions',
      text: 'Vets can help so fewer strays are born.',
      hint: 'Vets are people who help. This is something people can do.',
    },
    {
      id: 'tell-adult',
      photo: 'resting-stray',
      bucketId: 'actions',
      text: 'We can tell an adult when a stray needs help.',
      hint: '“We can…” tells us something people can do.',
    },
  ],
} satisfies RiverContent
