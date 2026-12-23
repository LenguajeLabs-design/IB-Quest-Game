import type { HomeLanguage } from '../homeLanguages'

type Translations = Record<string, Record<HomeLanguage, string>>

/**
 * Home-language support for Inquiry River, listed beside the English it
 * translates. These are DRAFT translations: ask a fluent speaker to check them.
 *
 * Key terms stay in English while a child is still working out what they mean,
 * so the translation does not give the answer away. If you change an English
 * sentence in river.ts, change it here too; the tests list any that are missing.
 */
export const riverContentTranslations: Translations = {
  'Our choices affect the ocean.': {
    'zh-Hans': '我们的选择会影响海洋。',
    ko: '우리의 선택은 바다에 영향을 줘요.',
    de: 'Unsere Entscheidungen wirken sich auf das Meer aus.',
  },
  'Tuning in': {
    'zh-Hans': '进入主题',
    ko: '주제와 연결하기',
    de: 'Einstimmen',
  },
  'Thinking about what I already know and what I wonder.': {
    'zh-Hans': '想一想我已经知道什么，还想知道什么。',
    ko: '내가 이미 아는 것과 궁금한 것을 생각해요.',
    de: 'Ich überlege, was ich schon weiß und was ich mich frage.',
  },
  'Help Panda share what he knows and wonders.': {
    'zh-Hans': '帮熊猫说出他知道的和想知道的事。',
    ko: '판다가 아는 것과 궁금한 것을 말하도록 도와주세요.',
    de: 'Hilf Panda zu sagen, was er weiß und was er sich fragt.',
  },
  'Panda is starting his PYPx. His topic is plastic in the ocean.': {
    'zh-Hans': '熊猫开始做他的 PYPx 了。他的主题是海洋里的塑料。',
    ko: '판다가 PYPx를 시작해요. 주제는 바다의 플라스틱이에요.',
    de: 'Panda beginnt seine PYPx. Sein Thema ist Plastik im Meer.',
  },
  'Today we are tuning in to our topic.': {
    'zh-Hans': '今天我们要对主题进行 “tuning in”。',
    ko: '오늘은 우리 주제에 대해 “tuning in”을 해요.',
    de: 'Heute machen wir „tuning in“ zu unserem Thema.',
  },
  'What should Panda do?': {
    'zh-Hans': '熊猫应该做什么？',
    ko: '판다는 무엇을 해야 할까요?',
    de: 'Was soll Panda tun?',
  },
  'Make his final poster': {
    'zh-Hans': '做最后的海报',
    ko: '마지막 포스터 만들기',
    de: 'Sein fertiges Plakat machen',
  },
  'Not yet! The poster comes later. Tuning in is the start.': {
    'zh-Hans': '还没到时候！海报以后再做。“Tuning in” 是第一步。',
    ko: '아직 아니에요! 포스터는 나중에 만들어요. “Tuning in”은 시작 단계예요.',
    de: 'Noch nicht! Das Plakat kommt später. „Tuning in“ ist der Anfang.',
  },
  'Share what he knows and wonders': {
    'zh-Hans': '说说他知道什么、想知道什么',
    ko: '아는 것과 궁금한 것 말하기',
    de: 'Erzählen, was er weiß und was er sich fragt',
  },
  'Yes! Tuning in means: What do I know? What do I wonder?': {
    'zh-Hans': '对！“Tuning in” 就是想：我知道什么？我想知道什么？',
    ko: '맞아요! “Tuning in”은 이런 뜻이에요. 나는 무엇을 알까? 무엇이 궁금할까?',
    de: 'Ja! „Tuning in“ heißt: Was weiß ich? Was frage ich mich?',
  },
  'Turn on a radio': {
    'zh-Hans': '打开收音机',
    ko: '라디오 켜기',
    de: 'Ein Radio einschalten',
  },
  'You can tune in a radio! But in inquiry, you tune in your brain.': {
    'zh-Hans': '英语里，调收音机也叫 “tune in”！但在探究中，是让大脑进入主题。',
    ko: '영어로 라디오 채널을 맞추는 것도 “tune in”이라고 해요! 하지만 탐구에서는 생각을 주제에 맞춰요.',
    de: 'Auf Englisch kann man auch ein Radio „tune in“! Aber beim Forschen stellst du dein Gehirn auf das Thema ein.',
  },
  'Tune in with Panda': {
    'zh-Hans': '和熊猫一起进入主题',
    ko: '판다와 함께 주제와 연결하기',
    de: 'Stimm dich mit Panda ein',
  },
  'Read each thought. Does Panda know it, or wonder it?': {
    'zh-Hans': '读一读每个想法。熊猫是已经知道，还是想知道？',
    ko: '생각을 하나씩 읽어 보세요. 판다가 아는 것일까요, 궁금한 것일까요?',
    de: 'Lies jeden Gedanken. Weiß Panda es schon oder fragt er es sich?',
  },
  'I know': {
    'zh-Hans': '我知道',
    ko: '나는 알아요',
    de: 'Ich weiß es',
  },
  'I wonder': {
    'zh-Hans': '我想知道',
    ko: '나는 궁금해요',
    de: 'Ich frage es mich',
  },
  'I saw plastic bottles on the beach.': {
    'zh-Hans': '我在海滩上看到了塑料瓶。',
    ko: '바닷가에서 플라스틱병을 봤어요.',
    de: 'Ich habe am Strand Plastikflaschen gesehen.',
  },
  'Panda saw it himself. So he already knows it.': {
    'zh-Hans': '这是熊猫亲眼看到的，所以他已经知道了。',
    ko: '판다가 직접 봤어요. 그래서 이미 알고 있어요.',
    de: 'Panda hat es selbst gesehen. Also weiß er es schon.',
  },
  'How does plastic get into the ocean?': {
    'zh-Hans': '塑料是怎么进入海洋的？',
    ko: '플라스틱은 어떻게 바다로 들어갈까요?',
    de: 'Wie kommt Plastik ins Meer?',
  },
  'This is a question. Panda wants to find out.': {
    'zh-Hans': '这是一个问题。熊猫想找到答案。',
    ko: '이것은 질문이에요. 판다는 답을 알고 싶어요.',
    de: 'Das ist eine Frage. Panda möchte es herausfinden.',
  },
  'Maybe sea animals eat plastic. I am not sure.': {
    'zh-Hans': '也许海洋动物会吃塑料。我不确定。',
    ko: '바다 동물이 플라스틱을 먹을지도 몰라요. 잘 모르겠어요.',
    de: 'Vielleicht fressen Meerestiere Plastik. Ich bin nicht sicher.',
  },
  '“Maybe” and “I am not sure” tell us he is still wondering.': {
    'zh-Hans':
      '“Maybe”（也许）和 “I am not sure”（我不确定）告诉我们，他还在想。',
    ko: '“Maybe”(어쩌면)와 “I am not sure”(잘 모르겠어요)는 아직 궁금해한다는 뜻이에요.',
    de: '„Maybe“ (vielleicht) und „I am not sure“ (ich bin nicht sicher) zeigen, dass er es sich noch fragt.',
  },
  'Many shopping bags are made of plastic.': {
    'zh-Hans': '很多购物袋是塑料做的。',
    ko: '많은 쇼핑백은 플라스틱으로 만들어요.',
    de: 'Viele Einkaufstüten sind aus Plastik.',
  },
  'Panda is sure about this. He already knows it.': {
    'zh-Hans': '熊猫对这一点很确定。他已经知道了。',
    ko: '판다는 이것을 확실히 알아요. 이미 아는 것이에요.',
    de: 'Panda ist sich hier sicher. Er weiß es schon.',
  },
  'I want to find out who cleans the ocean.': {
    'zh-Hans': '我想弄清楚是谁在清理海洋。',
    ko: '누가 바다를 청소하는지 알아보고 싶어요.',
    de: 'Ich möchte herausfinden, wer das Meer sauber macht.',
  },
  '“I want to find out” means he does not know yet.': {
    'zh-Hans': '“I want to find out”（我想弄清楚）说明他还不知道。',
    ko: '“I want to find out”(알아보고 싶어요)은 아직 모른다는 뜻이에요.',
    de: '„I want to find out“ (ich möchte herausfinden) heißt, dass er es noch nicht weiß.',
  },
  'Panda is tuned in! He knows some things and wonders about others.': {
    'zh-Hans': '熊猫进入主题了！有些事他知道，有些事他还想知道。',
    ko: '판다가 주제와 연결되었어요! 아는 것도 있고 궁금한 것도 있어요.',
    de: 'Panda ist eingestimmt! Manches weiß er, anderes fragt er sich noch.',
  },
  'Your teacher asks: “What are you thinking about this topic?”': {
    'zh-Hans': '老师问：“关于这个主题，你在想什么？”',
    ko: '선생님이 물어요. “이 주제에 대해 어떤 생각을 하고 있나요?”',
    de: 'Deine Lehrkraft fragt: „Was denkst du über dieses Thema?“',
  },
  'I already know that': {
    'zh-Hans': '我已经知道',
    ko: '나는 이미 알아요:',
    de: 'Ich weiß schon, dass',
  },
  'some people drop litter': {
    'zh-Hans': '有些人乱扔垃圾',
    ko: '어떤 사람들은 쓰레기를 아무 데나 버려요',
    de: 'manche Leute Müll auf den Boden werfen',
  },
  'Good start!': {
    'zh-Hans': '开头很好！',
    ko: '좋은 시작이에요!',
    de: 'Guter Anfang!',
  },
  'many animals live in the ocean': {
    'zh-Hans': '很多动物生活在海洋里',
    ko: '많은 동물이 바다에 살아요',
    de: 'viele Tiere im Meer leben',
  },
  'many bottles are plastic': {
    'zh-Hans': '很多瓶子是塑料的',
    ko: '많은 병이 플라스틱이에요',
    de: 'viele Flaschen aus Plastik sind',
  },
  'and I wonder': {
    'zh-Hans': '我还想知道',
    ko: '그리고 궁금해요:',
    de: 'und ich frage mich,',
  },
  'how plastic gets into the ocean': {
    'zh-Hans': '塑料是怎么进入海洋的',
    ko: '플라스틱이 어떻게 바다로 들어가는지',
    de: 'wie Plastik ins Meer kommt',
  },
  'Great wondering!': {
    'zh-Hans': '这个问题问得真好！',
    ko: '정말 좋은 궁금증이에요!',
    de: 'Eine tolle Frage!',
  },
  'how plastic hurts animals': {
    'zh-Hans': '塑料是怎么伤害动物的',
    ko: '플라스틱이 동물을 어떻게 다치게 하는지',
    de: 'wie Plastik Tieren schadet',
  },
  'what we can do to help': {
    'zh-Hans': '我们能做什么来帮忙',
    ko: '우리가 도울 수 있는 일이 무엇인지',
    de: 'was wir tun können, um zu helfen',
  },
  'What I know and wonder': {
    'zh-Hans': '我知道的和想知道的',
    ko: '내가 아는 것과 궁금한 것',
    de: 'Was ich weiß und mich frage',
  },
  'Panda pins his first ideas and questions on his display.': {
    'zh-Hans': '熊猫把最初的想法和问题钉在展板上。',
    ko: '판다가 첫 생각과 질문을 전시판에 붙여요.',
    de: 'Panda heftet seine ersten Ideen und Fragen an seine Ausstellungswand.',
  },
  'Lines of inquiry': {
    'zh-Hans': '探究线索',
    ko: '탐구 목록',
    de: 'Forschungsschwerpunkte',
  },
  'The smaller parts of our big idea that we investigate.': {
    'zh-Hans': '大概念中我们要去探究的几个小部分。',
    ko: '큰 생각을 작게 나누어 우리가 탐구하는 부분들이에요.',
    de: 'Die kleineren Teile unserer großen Idee, die wir erforschen.',
  },
  'Find the streams that flow from the big idea.': {
    'zh-Hans': '找出从大概念流出来的小溪。',
    ko: '큰 생각에서 흘러나오는 물줄기를 찾으세요.',
    de: 'Finde die Bäche, die aus der großen Idee fließen.',
  },
  'Panda has a big idea now. His teacher calls it the central idea: “Our choices affect the ocean.”':
    {
      'zh-Hans':
        '熊猫现在有了一个大概念。老师叫它 “central idea”（中心思想）：“我们的选择会影响海洋。”',
      ko: '이제 판다에게 큰 생각이 생겼어요. 선생님은 이것을 “central idea”(중심 아이디어)라고 해요. “우리의 선택은 바다에 영향을 줘요.”',
      de: 'Panda hat jetzt eine große Idee. Seine Lehrkraft nennt sie „central idea“ (zentrale Idee): „Unsere Entscheidungen wirken sich auf das Meer aus.“',
    },
  'Let’s look at our lines of inquiry.': {
    'zh-Hans': '我们来看看我们的 “lines of inquiry”。',
    ko: '우리의 “lines of inquiry”를 살펴봅시다.',
    de: 'Schauen wir uns unsere „lines of inquiry“ an.',
  },
  'What are lines of inquiry?': {
    'zh-Hans': '“Lines of inquiry” 是什么？',
    ko: '“Lines of inquiry”는 무엇일까요?',
    de: 'Was sind „lines of inquiry“?',
  },
  'Students standing in a line': {
    'zh-Hans': '排队的学生',
    ko: '줄을 선 학생들',
    de: 'Kinder, die in einer Reihe stehen',
  },
  'That is a line too! But here, a line is a path for our learning.': {
    'zh-Hans': '英语里，排队也叫 “line”！但在这里，“line” 是我们学习的一条路。',
    ko: '영어로는 그것도 “line”이에요! 하지만 여기에서 “line”은 배움의 길이에요.',
    de: 'Auf Englisch ist das auch eine „line“! Aber hier ist eine „line“ ein Weg für unser Lernen.',
  },
  'Lines we draw on a poster': {
    'zh-Hans': '画在海报上的线',
    ko: '포스터에 그리는 선',
    de: 'Linien, die wir auf ein Plakat malen',
  },
  'The word “line” is tricky! Here, it is a path for our learning.': {
    'zh-Hans': '“Line” 这个词有点难！在这里，它是我们学习的一条路。',
    ko: '“Line”은 헷갈리기 쉬운 말이에요! 여기에서는 배움의 길을 뜻해요.',
    de: 'Das Wort „line“ ist knifflig! Hier ist es ein Weg für unser Lernen.',
  },
  'Smaller parts of the big idea to investigate': {
    'zh-Hans': '大概念中要去探究的小部分',
    ko: '탐구할 큰 생각의 작은 부분들',
    de: 'Kleinere Teile der großen Idee, die wir erforschen',
  },
  'Yes! The big idea is the river. Lines of inquiry are its streams.': {
    'zh-Hans': '对！大概念是大河，“lines of inquiry” 是它的小溪。',
    ko: '맞아요! 큰 생각은 강이고, “lines of inquiry”는 그 강의 물줄기예요.',
    de: 'Ja! Die große Idee ist der Fluss. „Lines of inquiry“ sind seine Bäche.',
  },
  'Find the streams': {
    'zh-Hans': '找出小溪',
    ko: '물줄기 찾기',
    de: 'Finde die Bäche',
  },
  'Does it help us understand the big idea: “Our choices affect the ocean”?': {
    'zh-Hans': '它能帮助我们理解这个大概念吗：“我们的选择会影响海洋”？',
    ko: '“우리의 선택은 바다에 영향을 줘요”라는 큰 생각을 이해하는 데 도움이 되나요?',
    de: 'Hilft es uns, die große Idee zu verstehen: „Unsere Entscheidungen wirken sich auf das Meer aus“?',
  },
  'Yes, it is a stream': {
    'zh-Hans': '是，这是一条小溪',
    ko: '네, 물줄기예요',
    de: 'Ja, das ist ein Bach',
  },
  'No, it does not fit': {
    'zh-Hans': '不是，它不符合',
    ko: '아니요, 맞지 않아요',
    de: 'Nein, das passt nicht',
  },
  'How plastic gets into the ocean': {
    'zh-Hans': '塑料是怎么进入海洋的',
    ko: '플라스틱이 바다로 들어가는 방법',
    de: 'Wie Plastik ins Meer kommt',
  },
  'People’s choices put plastic there. So it fits the big idea.': {
    'zh-Hans': '是人们的选择让塑料进入海洋的，所以它符合大概念。',
    ko: '사람들의 선택 때문에 플라스틱이 바다로 가요. 그래서 큰 생각에 맞아요.',
    de: 'Durch Entscheidungen von Menschen kommt Plastik dorthin. Also passt es zur großen Idee.',
  },
  'My favourite sea animal': {
    'zh-Hans': '我最喜欢的海洋动物',
    ko: '내가 가장 좋아하는 바다 동물',
    de: 'Mein liebstes Meerestier',
  },
  'It is fun! But it does not tell us about our choices.': {
    'zh-Hans': '这很有趣！但它没有告诉我们关于选择的事。',
    ko: '재미있어요! 하지만 우리의 선택에 대해 알려 주지는 않아요.',
    de: 'Das macht Spaß! Aber es sagt nichts über unsere Entscheidungen.',
  },
  'How plastic affects sea animals': {
    'zh-Hans': '塑料怎样影响海洋动物',
    ko: '플라스틱이 바다 동물에게 주는 영향',
    de: 'Wie sich Plastik auf Meerestiere auswirkt',
  },
  'It shows what our choices do to the ocean. So it fits.': {
    'zh-Hans': '它说明了我们的选择给海洋带来什么，所以符合。',
    ko: '우리의 선택이 바다에 어떤 영향을 주는지 보여 줘요. 그래서 맞아요.',
    de: 'Es zeigt, was unsere Entscheidungen im Meer bewirken. Also passt es.',
  },
  'How to draw a turtle': {
    'zh-Hans': '怎样画海龟',
    ko: '거북이를 그리는 방법',
    de: 'Wie man eine Schildkröte malt',
  },
  'Drawing is a skill. It does not explain the big idea.': {
    'zh-Hans': '画画是一种技能。它不能解释大概念。',
    ko: '그리기는 기술이에요. 큰 생각을 설명해 주지는 않아요.',
    de: 'Malen ist eine Fähigkeit. Es erklärt die große Idee nicht.',
  },
  'What people can do to help the ocean': {
    'zh-Hans': '人们能做什么来帮助海洋',
    ko: '바다를 돕기 위해 사람들이 할 수 있는 일',
    de: 'Was Menschen tun können, um dem Meer zu helfen',
  },
  'Helping is a choice we can make. So it fits the big idea.': {
    'zh-Hans': '帮助海洋是我们可以做的选择，所以它符合大概念。',
    ko: '돕는 것은 우리가 할 수 있는 선택이에요. 그래서 큰 생각에 맞아요.',
    de: 'Helfen ist eine Entscheidung, die wir treffen können. Also passt es zur großen Idee.',
  },
  'Three streams flow from one big idea. Those are Panda’s lines of inquiry!': {
    'zh-Hans': '三条小溪从一个大概念流出来。这就是熊猫的 “lines of inquiry”！',
    ko: '큰 생각 하나에서 물줄기 세 개가 흘러나와요. 이것이 판다의 “lines of inquiry”예요!',
    de: 'Aus einer großen Idee fließen drei Bäche. Das sind Pandas „lines of inquiry“!',
  },
  'Panda finds a note: “A turtle ate a plastic bag.” Your teacher asks: “Which line of inquiry does this fit?”':
    {
      'zh-Hans':
        '熊猫找到一条笔记：“一只海龟吃了塑料袋。”老师问：“这符合哪一条 line of inquiry？”',
      ko: '판다가 노트를 찾았어요. “거북이가 비닐봉지를 먹었어요.” 선생님이 물어요. “이것은 어떤 line of inquiry에 맞을까요?”',
      de: 'Panda findet eine Notiz: „Eine Schildkröte hat eine Plastiktüte gefressen.“ Deine Lehrkraft fragt: „Zu welcher line of inquiry passt das?“',
    },
  'It fits the line of inquiry about': {
    'zh-Hans': '它符合这条探究线索：',
    ko: '이 노트에 맞는 탐구 목록:',
    de: 'Es passt zu dem Forschungsschwerpunkt,',
  },
  'The note is about a turtle. Which line is about animals?': {
    'zh-Hans': '这条笔记讲的是海龟。哪一条是关于动物的？',
    ko: '이 노트는 거북이 이야기예요. 어떤 것이 동물에 대한 것일까요?',
    de: 'In der Notiz geht es um eine Schildkröte. Bei welchem Schwerpunkt geht es um Tiere?',
  },
  'how plastic affects sea animals': {
    'zh-Hans': '塑料怎样影响海洋动物',
    ko: '플라스틱이 바다 동물에게 어떤 영향을 주는지',
    de: 'wie sich Plastik auf Meerestiere auswirkt',
  },
  'Yes, a turtle is a sea animal.': {
    'zh-Hans': '对，海龟是海洋动物。',
    ko: '맞아요, 바다거북은 바다 동물이에요.',
    de: 'Ja, eine Meeresschildkröte ist ein Meerestier.',
  },
  'what people can do to help': {
    'zh-Hans': '人们能做什么来帮忙',
    ko: '사람들이 도울 수 있는 일이 무엇인지',
    de: 'was Menschen tun können, um zu helfen',
  },
  'Nobody is helping in this note. Which line is about animals?': {
    'zh-Hans': '这条笔记里没有人在帮忙。哪一条是关于动物的？',
    ko: '이 노트에는 돕는 사람이 없어요. 어떤 것이 동물에 대한 것일까요?',
    de: 'In dieser Notiz hilft niemand. Bei welchem Schwerpunkt geht es um Tiere?',
  },
  because: {
    'zh-Hans': '因为',
    ko: '왜냐하면',
    de: 'weil',
  },
  'it shows what happened to a turtle': {
    'zh-Hans': '它说明了一只海龟遇到了什么事',
    ko: '거북이에게 일어난 일을 보여 주기 때문이에요',
    de: 'es zeigt, was einer Schildkröte passiert ist',
  },
  'Great reason!': {
    'zh-Hans': '这个理由很好！',
    ko: '아주 좋은 이유예요!',
    de: 'Ein super Grund!',
  },
  'I like turtles': {
    'zh-Hans': '我喜欢海龟',
    ko: '내가 거북이를 좋아하기 때문이에요',
    de: 'ich Schildkröten mag',
  },
  'Turtles are great! But say how the note fits the line.': {
    'zh-Hans': '海龟很可爱！但请说说这条笔记为什么符合。',
    ko: '거북이는 멋져요! 하지만 노트가 왜 맞는지 말해 보세요.',
    de: 'Schildkröten sind toll! Aber sag, warum die Notiz dazu passt.',
  },
  'My three lines of inquiry': {
    'zh-Hans': '我的三条探究线索',
    ko: '나의 세 가지 탐구 목록',
    de: 'Meine drei Forschungsschwerpunkte',
  },
  'Panda adds his big idea and its three streams to his display.': {
    'zh-Hans': '熊猫把大概念和三条小溪放到展板上。',
    ko: '판다가 큰 생각과 물줄기 세 개를 전시판에 붙여요.',
    de: 'Panda hängt seine große Idee und ihre drei Bäche an seine Ausstellungswand.',
  },
  'Sorting out': {
    'zh-Hans': '整理信息',
    ko: '정보 정리하기',
    de: 'Ordnen',
  },
  'Grouping my information to see what it tells me.': {
    'zh-Hans': '把信息分组，看看它们告诉我什么。',
    ko: '정보를 묶어서 무엇을 알려 주는지 살펴봐요.',
    de: 'Ich ordne meine Informationen in Gruppen, um zu sehen, was sie mir sagen.',
  },
  'Help Panda group his messy notes.': {
    'zh-Hans': '帮熊猫把乱糟糟的笔记分组。',
    ko: '판다의 뒤죽박죽 노트를 묶도록 도와주세요.',
    de: 'Hilf Panda, seine unordentlichen Notizen in Gruppen zu ordnen.',
  },
  'Panda has read books and asked people questions. Now he has lots of messy notes!':
    {
      'zh-Hans': '熊猫读了书，也问了别人问题。现在他有很多乱糟糟的笔记！',
      ko: '판다는 책을 읽고 사람들에게 질문도 했어요. 이제 뒤죽박죽인 노트가 아주 많아요!',
      de: 'Panda hat Bücher gelesen und Leuten Fragen gestellt. Jetzt hat er ganz viele unordentliche Notizen!',
    },
  'You have lots of information. It is time for sorting out.': {
    'zh-Hans': '你们有了很多信息。现在该 “sorting out” 了。',
    ko: '정보가 많이 모였어요. 이제 “sorting out”을 할 시간이에요.',
    de: 'Ihr habt viele Informationen. Jetzt ist es Zeit für „sorting out“.',
  },
  'Group his notes and look for patterns': {
    'zh-Hans': '把笔记分组，找出规律',
    ko: '노트를 묶고 규칙 찾기',
    de: 'Seine Notizen gruppieren und Muster suchen',
  },
  'Yes! Sorting out helps us see what our information means.': {
    'zh-Hans': '对！“Sorting out” 帮助我们看懂信息的意思。',
    ko: '맞아요! “Sorting out”을 하면 정보가 무엇을 뜻하는지 알 수 있어요.',
    de: 'Ja! „Sorting out“ hilft uns zu sehen, was unsere Informationen bedeuten.',
  },
  'Tidy up the classroom': {
    'zh-Hans': '收拾教室',
    ko: '교실 정리하기',
    de: 'Das Klassenzimmer aufräumen',
  },
  'We can sort out a messy room too! In inquiry, we sort information.': {
    'zh-Hans':
      '英语里，收拾房间也可以叫 “sort out”！但在探究中，我们整理的是信息。',
    ko: '영어로 어질러진 방을 치우는 것도 “sort out”이라고 해요! 탐구에서는 정보를 정리해요.',
    de: 'Auf Englisch kann man auch ein Zimmer „sort out“! Beim Forschen ordnen wir Informationen.',
  },
  'Look for more books': {
    'zh-Hans': '找更多的书',
    ko: '책 더 찾아보기',
    de: 'Mehr Bücher suchen',
  },
  'That is finding out. Panda already has lots of information.': {
    'zh-Hans': '那是 “finding out”（寻找信息）。熊猫已经有很多信息了。',
    ko: '그것은 “finding out”(알아보기)이에요. 판다는 이미 정보가 많아요.',
    de: 'Das ist „finding out“ (herausfinden). Panda hat schon viele Informationen.',
  },
  'Sort Panda’s notes': {
    'zh-Hans': '整理熊猫的笔记',
    ko: '판다의 노트 정리하기',
    de: 'Ordne Pandas Notizen',
  },
  'Which line of inquiry does each note belong to?': {
    'zh-Hans': '每条笔记属于哪一条 line of inquiry？',
    ko: '각 노트는 어떤 line of inquiry에 속할까요?',
    de: 'Zu welcher line of inquiry gehört jede Notiz?',
  },
  'How plastic gets in': {
    'zh-Hans': '塑料怎么进入海洋',
    ko: '플라스틱이 들어가는 방법',
    de: 'Wie Plastik hineinkommt',
  },
  'How it affects animals': {
    'zh-Hans': '怎样影响动物',
    ko: '동물에게 주는 영향',
    de: 'Wie es Tiere betrifft',
  },
  'What people can do': {
    'zh-Hans': '人们能做什么',
    ko: '사람들이 할 수 있는 일',
    de: 'Was Menschen tun können',
  },
  'Rain can wash litter into rivers.': {
    'zh-Hans': '雨水会把垃圾冲进河里。',
    ko: '비가 쓰레기를 강으로 쓸어 갈 수 있어요.',
    de: 'Regen kann Müll in Flüsse spülen.',
  },
  'Rivers go to the ocean. So this is about how plastic gets in.': {
    'zh-Hans': '河水流向海洋，所以这是关于塑料怎么进入海洋的。',
    ko: '강은 바다로 흘러가요. 그래서 플라스틱이 들어가는 방법에 대한 노트예요.',
    de: 'Flüsse fließen ins Meer. Also geht es darum, wie Plastik hineinkommt.',
  },
  'Some turtles eat plastic bags.': {
    'zh-Hans': '有些海龟会吃塑料袋。',
    ko: '어떤 거북이는 비닐봉지를 먹어요.',
    de: 'Manche Schildkröten fressen Plastiktüten.',
  },
  'Look for the animal in this note.': {
    'zh-Hans': '找一找这条笔记里的动物。',
    ko: '이 노트에서 동물을 찾아보세요.',
    de: 'Such das Tier in dieser Notiz.',
  },
  'We can use a bottle again and again.': {
    'zh-Hans': '我们可以反复使用一个瓶子。',
    ko: '병 하나를 여러 번 다시 쓸 수 있어요.',
    de: 'Wir können eine Flasche immer wieder benutzen.',
  },
  '“We can…” tells us something people can do.': {
    'zh-Hans': '“We can…”（我们可以……）告诉我们人们能做的事。',
    ko: '“We can…”(우리는 …할 수 있어요)은 사람들이 할 수 있는 일을 알려 줘요.',
    de: '„We can …“ (wir können …) sagt uns, was Menschen tun können.',
  },
  'Fish can get stuck in old plastic nets.': {
    'zh-Hans': '鱼可能会被旧塑料渔网缠住。',
    ko: '물고기가 버려진 플라스틱 그물에 걸릴 수 있어요.',
    de: 'Fische können in alten Plastiknetzen hängen bleiben.',
  },
  'What happens to the fish? Look for the animal.': {
    'zh-Hans': '鱼怎么了？找一找动物。',
    ko: '물고기에게 무슨 일이 생기나요? 동물을 찾아보세요.',
    de: 'Was passiert mit den Fischen? Such das Tier.',
  },
  'Rivers can carry plastic to the ocean.': {
    'zh-Hans': '河流会把塑料带到海洋。',
    ko: '강은 플라스틱을 바다로 옮길 수 있어요.',
    de: 'Flüsse können Plastik ins Meer tragen.',
  },
  'This tells us how plastic travels to the ocean.': {
    'zh-Hans': '这告诉我们塑料是怎么到海洋的。',
    ko: '플라스틱이 어떻게 바다로 가는지 알려 줘요.',
    de: 'Das sagt uns, wie Plastik ins Meer gelangt.',
  },
  'Families can join a beach clean-up.': {
    'zh-Hans': '家人们可以一起参加海滩清洁活动。',
    ko: '가족이 함께 바닷가 청소에 참여할 수 있어요.',
    de: 'Familien können bei einer Strandreinigung mitmachen.',
  },
  'A clean-up is something people can do.': {
    'zh-Hans': '清洁活动是人们能做的事。',
    ko: '청소는 사람들이 할 수 있는 일이에요.',
    de: 'Eine Reinigungsaktion ist etwas, das Menschen tun können.',
  },
  'The messy notes make sense now. That is sorting out!': {
    'zh-Hans': '乱糟糟的笔记现在清楚了。这就是 “sorting out”！',
    ko: '뒤죽박죽이던 노트가 이제 이해돼요. 이것이 “sorting out”이에요!',
    de: 'Die unordentlichen Notizen ergeben jetzt Sinn. Das ist „sorting out“!',
  },
  'Look at two notes: “Rain can wash litter into rivers” and “Rivers can carry plastic to the ocean.” Your teacher asks: “Why did you group these?”':
    {
      'zh-Hans':
        '看这两条笔记：“雨水会把垃圾冲进河里”和“河流会把塑料带到海洋”。老师问：“你为什么把它们放在一组？”',
      ko: '노트 두 개를 보세요. “비가 쓰레기를 강으로 쓸어 갈 수 있어요.” “강은 플라스틱을 바다로 옮길 수 있어요.” 선생님이 물어요. “왜 이것들을 함께 묶었나요?”',
      de: 'Schau dir zwei Notizen an: „Regen kann Müll in Flüsse spülen“ und „Flüsse können Plastik ins Meer tragen“. Deine Lehrkraft fragt: „Warum hast du diese zusammengelegt?“',
    },
  'I put these together because they both show': {
    'zh-Hans': '我把它们放在一起，因为它们都说明了',
    ko: '이것들을 함께 묶었어요. 둘 다 보여 주는 것:',
    de: 'Ich habe diese zusammengelegt, weil beide zeigen,',
  },
  'what people can do': {
    'zh-Hans': '人们能做什么',
    ko: '사람들이 할 수 있는 일이 무엇인지',
    de: 'was Menschen tun können',
  },
  'Look again. Are people helping in these notes?': {
    'zh-Hans': '再看一看。这些笔记里有人在帮忙吗？',
    ko: '다시 보세요. 이 노트에서 사람들이 돕고 있나요?',
    de: 'Schau noch einmal. Helfen in diesen Notizen Menschen?',
  },
  'Yes, that is what the notes share.': {
    'zh-Hans': '对，这就是两条笔记的共同点。',
    ko: '맞아요, 그것이 두 노트의 공통점이에요.',
    de: 'Ja, das haben die Notizen gemeinsam.',
  },
  'I notice that': {
    'zh-Hans': '我发现',
    ko: '내가 알아차린 것:',
    de: 'Mir fällt auf, dass',
  },
  'moving water carries plastic': {
    'zh-Hans': '流动的水会带走塑料',
    ko: '흐르는 물이 플라스틱을 옮겨요',
    de: 'fließendes Wasser Plastik mitnimmt',
  },
  'You found a pattern!': {
    'zh-Hans': '你找到规律了！',
    ko: '규칙을 찾았어요!',
    de: 'Du hast ein Muster gefunden!',
  },
  'the ocean is blue': {
    'zh-Hans': '海洋是蓝色的',
    ko: '바다는 파란색이에요',
    de: 'das Meer blau ist',
  },
  'That is true, but these notes do not tell us that.': {
    'zh-Hans': '没错，但这两条笔记没有告诉我们这一点。',
    ko: '맞는 말이지만, 이 노트들이 알려 주는 내용은 아니에요.',
    de: 'Das stimmt, aber das sagen uns diese Notizen nicht.',
  },
  'My sorted notes': {
    'zh-Hans': '我整理好的笔记',
    ko: '내가 정리한 노트',
    de: 'Meine geordneten Notizen',
  },
  'Panda puts his notes in three clear groups on his display.': {
    'zh-Hans': '熊猫把笔记清楚地分成三组，放到展板上。',
    ko: '판다가 노트를 세 묶음으로 나누어 전시판에 붙여요.',
    de: 'Panda hängt seine Notizen in drei klaren Gruppen an seine Ausstellungswand.',
  },
  'Finding out': {
    'zh-Hans': '寻找信息',
    ko: '알아보기',
    de: 'Herausfinden',
  },
  'Getting information: reading, asking, watching.': {
    'zh-Hans': '获取信息：阅读、提问、观察。',
    ko: '정보 모으기: 읽기, 묻기, 관찰하기.',
    de: 'Informationen sammeln: lesen, fragen, beobachten.',
  },
  'Going further': {
    'zh-Hans': '深入探究',
    ko: '더 깊이 탐구하기',
    de: 'Weiterforschen',
  },
  'Following a new question more deeply.': {
    'zh-Hans': '更深入地探究一个新问题。',
    ko: '새로운 질문을 더 깊이 탐구해요.',
    de: 'Einer neuen Frage genauer nachgehen.',
  },
  'Making conclusions': {
    'zh-Hans': '得出结论',
    ko: '결론 내리기',
    de: 'Schlüsse ziehen',
  },
  'Saying what I think now, and why.': {
    'zh-Hans': '说说我现在怎么想，为什么。',
    ko: '지금 내 생각과 그 이유를 말해요.',
    de: 'Sagen, was ich jetzt denke und warum.',
  },
  'Taking action': {
    'zh-Hans': '采取行动',
    ko: '행동하기',
    de: 'Handeln',
  },
  'Doing something with what I learned.': {
    'zh-Hans': '用学到的东西去做一件事。',
    ko: '배운 것으로 무언가를 해요.',
    de: 'Mit dem, was ich gelernt habe, etwas tun.',
  },
  'Central idea': {
    'zh-Hans': '中心思想',
    ko: '중심 아이디어',
    de: 'Zentrale Idee',
  },
  'The one big idea we are learning about.': {
    'zh-Hans': '我们正在学习的那一个大概念。',
    ko: '우리가 배우고 있는 하나의 큰 생각이에요.',
    de: 'Die eine große Idee, über die wir lernen.',
  },
  'Share what I already know and wonder': {
    'zh-Hans': '说说我已经知道什么、想知道什么',
    ko: '내가 이미 아는 것과 궁금한 것 말하기',
    de: 'Erzählen, was ich schon weiß und was ich mich frage',
  },
  'Before we start, let’s do some tuning in.': {
    'zh-Hans': '开始之前，我们先来做 “tuning in”。',
    ko: '시작하기 전에 “tuning in”을 해 봅시다.',
    de: 'Bevor wir anfangen, machen wir „tuning in“.',
  },
  'Today we are still tuning in.': {
    'zh-Hans': '今天我们还在做 “tuning in”。',
    ko: '오늘도 계속 “tuning in”을 해요.',
    de: 'Heute sind wir noch beim „tuning in“.',
  },
  'Say the one big idea I am learning about': {
    'zh-Hans': '说出我正在学习的那一个大概念',
    ko: '내가 배우고 있는 하나의 큰 생각 말하기',
    de: 'Die eine große Idee sagen, über die ich lerne',
  },
  'What is your central idea?': {
    'zh-Hans': '你的 “central idea” 是什么？',
    ko: '여러분의 “central idea”는 무엇인가요?',
    de: 'Was ist deine „central idea“?',
  },
  'Let’s go back to the central idea.': {
    'zh-Hans': '我们回到 “central idea”。',
    ko: '“central idea”로 다시 돌아가 봅시다.',
    de: 'Gehen wir zurück zur „central idea“.',
  },
  'Look at the smaller parts of the big idea': {
    'zh-Hans': '看看大概念的几个小部分',
    ko: '큰 생각의 작은 부분들 살펴보기',
    de: 'Die kleineren Teile der großen Idee anschauen',
  },
  'Let’s check our lines of inquiry.': {
    'zh-Hans': '我们来检查一下 “lines of inquiry”。',
    ko: '우리의 “lines of inquiry”를 확인해 봅시다.',
    de: 'Prüfen wir unsere „lines of inquiry“.',
  },
  'Tell me about your lines of inquiry.': {
    'zh-Hans': '跟我说说你的 “lines of inquiry”。',
    ko: '여러분의 “lines of inquiry”에 대해 말해 주세요.',
    de: 'Erzähl mir von deinen „lines of inquiry“.',
  },
  'Read, ask and watch to get information': {
    'zh-Hans': '通过阅读、提问和观察来获取信息',
    ko: '읽고, 묻고, 관찰해서 정보 모으기',
    de: 'Lesen, fragen und beobachten, um Informationen zu bekommen',
  },
  'This week is all about finding out.': {
    'zh-Hans': '这个星期我们主要做 “finding out”。',
    ko: '이번 주에는 “finding out”을 해요.',
    de: 'Diese Woche geht es nur um „finding out“.',
  },
  'How will you do your finding out?': {
    'zh-Hans': '你打算怎么做 “finding out”？',
    ko: '“finding out”을 어떻게 할 건가요?',
    de: 'Wie wirst du dein „finding out“ machen?',
  },
  'Group my notes and look for patterns': {
    'zh-Hans': '把我的笔记分组，找出规律',
    ko: '내 노트를 묶고 규칙 찾기',
    de: 'Meine Notizen gruppieren und Muster suchen',
  },
  'Your group is ready for sorting out.': {
    'zh-Hans': '你们小组可以开始 “sorting out” 了。',
    ko: '여러분 모둠은 “sorting out”을 할 준비가 됐어요.',
    de: 'Eure Gruppe ist bereit für „sorting out“.',
  },
  'Let’s spend today sorting out.': {
    'zh-Hans': '今天我们来做 “sorting out”。',
    ko: '오늘은 “sorting out”을 해 봅시다.',
    de: 'Heute nehmen wir uns Zeit für „sorting out“.',
  },
  'Follow a new question more deeply': {
    'zh-Hans': '更深入地探究一个新问题',
    ko: '새로운 질문을 더 깊이 탐구하기',
    de: 'Einer neuen Frage genauer nachgehen',
  },
  'I think you are ready for going further.': {
    'zh-Hans': '我觉得你们可以开始 “going further” 了。',
    ko: '여러분은 “going further”를 할 준비가 된 것 같아요.',
    de: 'Ich glaube, ihr seid bereit für „going further“.',
  },
  'What will you do for going further?': {
    'zh-Hans': '在 “going further” 时，你要做什么？',
    ko: '“going further”를 위해 무엇을 할 건가요?',
    de: 'Was wirst du beim „going further“ machen?',
  },
  'Say what I think now, and why': {
    'zh-Hans': '说说我现在怎么想，为什么',
    ko: '지금 내 생각과 그 이유 말하기',
    de: 'Sagen, was ich jetzt denke und warum',
  },
  'It is time to start making conclusions.': {
    'zh-Hans': '现在该开始 “making conclusions” 了。',
    ko: '이제 “making conclusions”를 시작할 시간이에요.',
    de: 'Es ist Zeit, mit „making conclusions“ anzufangen.',
  },
  'Today you will be making conclusions.': {
    'zh-Hans': '今天你们要做 “making conclusions”。',
    ko: '오늘은 “making conclusions”를 할 거예요.',
    de: 'Heute macht ihr „making conclusions“.',
  },
  'Use what I learned to help or change something': {
    'zh-Hans': '用我学到的东西去帮忙或改变一件事',
    ko: '배운 것으로 돕거나 무언가를 바꾸기',
    de: 'Mit dem, was ich gelernt habe, helfen oder etwas verändern',
  },
  'How will your group be taking action?': {
    'zh-Hans': '你们小组打算怎样 “taking action”？',
    ko: '여러분 모둠은 “taking action”을 어떻게 할 건가요?',
    de: 'Wie wird eure Gruppe „taking action“ umsetzen?',
  },
  'Let’s plan for taking action.': {
    'zh-Hans': '我们来计划 “taking action”。',
    ko: '“taking action”을 계획해 봅시다.',
    de: 'Planen wir unser „taking action“.',
  },
  'Wind can blow plastic bags into the sea.': {
    'zh-Hans': '风会把塑料袋吹进海里。',
    ko: '바람이 비닐봉지를 바다로 날려 보낼 수 있어요.',
    de: 'Der Wind kann Plastiktüten ins Meer wehen.',
  },
  'The wind moves the bags. So this is how plastic gets in.': {
    'zh-Hans': '风把袋子吹走了，所以这是塑料进入海洋的方式。',
    ko: '바람이 봉지를 옮겨요. 그래서 플라스틱이 들어가는 방법이에요.',
    de: 'Der Wind bewegt die Tüten. So kommt Plastik hinein.',
  },
  'Waves can pull litter off the beach.': {
    'zh-Hans': '海浪会把沙滩上的垃圾卷走。',
    ko: '파도가 해변의 쓰레기를 끌고 갈 수 있어요.',
    de: 'Wellen können Müll vom Strand ziehen.',
  },
  'The waves move the litter. So this is how plastic gets in.': {
    'zh-Hans': '海浪把垃圾带走了，所以这是塑料进入海洋的方式。',
    ko: '파도가 쓰레기를 옮겨요. 그래서 플라스틱이 들어가는 방법이에요.',
    de: 'Die Wellen bewegen den Müll. So kommt Plastik hinein.',
  },
  'To a turtle, a bag can look like a jellyfish.': {
    'zh-Hans': '在海龟眼里，塑料袋可能很像水母。',
    ko: '거북이에게는 비닐봉지가 해파리처럼 보일 수 있어요.',
    de: 'Für eine Schildkröte kann eine Tüte wie eine Qualle aussehen.',
  },
  'Some seabirds eat small bits of plastic.': {
    'zh-Hans': '有些海鸟会吃下小块塑料。',
    ko: '어떤 바닷새는 작은 플라스틱 조각을 먹어요.',
    de: 'Manche Seevögel fressen kleine Plastikstücke.',
  },
  'What do the birds eat? This is about animals.': {
    'zh-Hans': '海鸟吃了什么？这是关于动物的。',
    ko: '새들이 무엇을 먹나요? 이것은 동물에 대한 거예요.',
    de: 'Was fressen die Vögel? Hier geht es um Tiere.',
  },
  'We can put litter in the right bin.': {
    'zh-Hans': '我们可以把垃圾扔进正确的垃圾桶。',
    ko: '우리는 쓰레기를 알맞은 통에 버릴 수 있어요.',
    de: 'Wir können Müll in den richtigen Eimer werfen.',
  },
  'We can make posters to teach other people.': {
    'zh-Hans': '我们可以做海报来告诉别人。',
    ko: '우리는 포스터를 만들어 다른 사람에게 알릴 수 있어요.',
    de: 'Wir können Plakate machen, um anderen etwas beizubringen.',
  },
  'The ocean': {
    'zh-Hans': '海洋',
    ko: '바다',
    de: 'Das Meer',
  },
  'Stray animals': {
    'zh-Hans': '流浪动物',
    ko: '떠돌이 동물',
    de: 'Streunende Tiere',
  },
  'Our choices can change the lives of stray animals.': {
    'zh-Hans': '我们的选择可以改变流浪动物的生活。',
    ko: '우리의 선택은 떠돌이 동물의 삶을 바꿀 수 있어요.',
    de: 'Unsere Entscheidungen können das Leben streunender Tiere verändern.',
  },
  'Panda is starting his PYPx. His topic is stray animals. A stray is a pet animal with no home.':
    {
      'zh-Hans':
        '熊猫开始做他的 PYPx 了。他的主题是流浪动物。流浪动物就是没有家的宠物。',
      ko: '판다가 PYPx를 시작해요. 주제는 떠돌이 동물이에요. 떠돌이 동물은 집이 없는 반려동물이에요.',
      de: 'Panda beginnt seine PYPx. Sein Thema sind streunende Tiere. Ein Streuner ist ein Haustier ohne Zuhause.',
    },
  'I saw a cat living near my school.': {
    'zh-Hans': '我看到一只猫住在学校附近。',
    ko: '학교 근처에 사는 고양이를 봤어요.',
    de: 'Ich habe eine Katze gesehen, die in der Nähe meiner Schule lebt.',
  },
  'Why do some dogs have no home?': {
    'zh-Hans': '为什么有些狗没有家？',
    ko: '왜 어떤 개는 집이 없을까요?',
    de: 'Warum haben manche Hunde kein Zuhause?',
  },
  'Maybe strays find food in bins. I am not sure.': {
    'zh-Hans': '也许流浪动物在垃圾桶里找吃的。我不确定。',
    ko: '떠돌이 동물은 쓰레기통에서 먹이를 찾을지도 몰라요. 잘 모르겠어요.',
    de: 'Vielleicht finden Streuner Futter in Mülleimern. Ich bin nicht sicher.',
  },
  'Dogs and cats need food and water.': {
    'zh-Hans': '狗和猫需要食物和水。',
    ko: '개와 고양이는 먹이와 물이 필요해요.',
    de: 'Hunde und Katzen brauchen Futter und Wasser.',
  },
  'I want to find out who helps stray animals.': {
    'zh-Hans': '我想知道谁在帮助流浪动物。',
    ko: '누가 떠돌이 동물을 돕는지 알아보고 싶어요.',
    de: 'Ich möchte herausfinden, wer streunenden Tieren hilft.',
  },
  'some cats and dogs have no home': {
    'zh-Hans': '有些猫和狗没有家',
    ko: '어떤 고양이와 개는 집이 없어요',
    de: 'manche Katzen und Hunde kein Zuhause haben',
  },
  'animals need food and water': {
    'zh-Hans': '动物需要食物和水',
    ko: '동물은 먹이와 물이 필요해요',
    de: 'Tiere Futter und Wasser brauchen',
  },
  'some people adopt pets': {
    'zh-Hans': '有些人会领养宠物',
    ko: '어떤 사람들은 동물을 입양해요',
    de: 'manche Menschen Haustiere adoptieren',
  },
  'why animals become strays': {
    'zh-Hans': '动物为什么会变成流浪动物',
    ko: '동물이 왜 떠돌이가 되는지',
    de: 'warum Tiere zu Streunern werden',
  },
  'how strays stay safe': {
    'zh-Hans': '流浪动物怎样保护自己',
    ko: '떠돌이 동물이 어떻게 안전하게 지내는지',
    de: 'wie Streuner sich schützen',
  },
  'Panda has a big idea now. His teacher calls it the central idea: “Our choices can change the lives of stray animals.”':
    {
      'zh-Hans':
        '熊猫现在有了一个大概念。老师把它叫做 “central idea”：“我们的选择可以改变流浪动物的生活。”',
      ko: '이제 판다에게 큰 생각이 생겼어요. 선생님은 이것을 “central idea”라고 불러요: “우리의 선택은 떠돌이 동물의 삶을 바꿀 수 있어요.”',
      de: 'Panda hat jetzt eine große Idee. Seine Lehrkraft nennt sie „central idea“: „Unsere Entscheidungen können das Leben streunender Tiere verändern.“',
    },
  'Does it help us understand the big idea: “Our choices can change the lives of stray animals”?':
    {
      'zh-Hans':
        '它能帮助我们理解这个大概念吗：“我们的选择可以改变流浪动物的生活”？',
      ko: '“우리의 선택은 떠돌이 동물의 삶을 바꿀 수 있어요”라는 큰 생각을 이해하는 데 도움이 되나요?',
      de: 'Hilft es uns, die große Idee zu verstehen: „Unsere Entscheidungen können das Leben streunender Tiere verändern“?',
    },
  'Why animals become strays': {
    'zh-Hans': '动物为什么会变成流浪动物',
    ko: '동물이 떠돌이가 되는 이유',
    de: 'Warum Tiere zu Streunern werden',
  },
  'People’s choices can leave a pet with no home. So it fits.': {
    'zh-Hans': '人们的选择可能让宠物失去家。所以它符合。',
    ko: '사람들의 선택 때문에 반려동물이 집을 잃을 수 있어요. 그래서 맞아요.',
    de: 'Durch Entscheidungen von Menschen kann ein Haustier sein Zuhause verlieren. Also passt es.',
  },
  'My favourite kind of dog': {
    'zh-Hans': '我最喜欢的狗的品种',
    ko: '내가 가장 좋아하는 개의 종류',
    de: 'Meine liebste Hunderasse',
  },
  'How to draw a cat': {
    'zh-Hans': '怎样画一只猫',
    ko: '고양이를 그리는 방법',
    de: 'Wie man eine Katze malt',
  },
  'How living on the street affects animals': {
    'zh-Hans': '流浪生活怎样影响动物',
    ko: '거리 생활이 동물에게 주는 영향',
    de: 'Wie sich das Leben auf der Straße auf Tiere auswirkt',
  },
  'It shows how strays live. So it helps us understand the big idea.': {
    'zh-Hans': '它说明流浪动物怎样生活，所以能帮助我们理解大概念。',
    ko: '떠돌이 동물이 어떻게 사는지 보여 줘요. 그래서 큰 생각을 이해하는 데 도움이 돼요.',
    de: 'Es zeigt, wie Streuner leben. So hilft es uns, die große Idee zu verstehen.',
  },
  'What people can do to help stray animals': {
    'zh-Hans': '人们能做什么来帮助流浪动物',
    ko: '사람들이 떠돌이 동물을 위해 할 수 있는 일',
    de: 'Was Menschen tun können, um streunenden Tieren zu helfen',
  },
  'Panda finds a note: “A stray cat got sick in the cold.” Your teacher asks: “Which line of inquiry does this fit?”':
    {
      'zh-Hans':
        '熊猫找到一条笔记：“一只流浪猫在寒冷中生病了。”老师问：“这符合哪一条 line of inquiry？”',
      ko: '판다가 노트를 찾았어요: “떠돌이 고양이가 추위 때문에 아팠어요.” 선생님이 물어요: “이것은 어떤 line of inquiry에 맞나요?”',
      de: 'Panda findet eine Notiz: „Eine streunende Katze wurde in der Kälte krank.“ Deine Lehrkraft fragt: „Zu welcher line of inquiry passt das?“',
    },
  'This cat is already a stray. What happened to it on the street?': {
    'zh-Hans': '这只猫已经是流浪猫了。它在街上遇到了什么事？',
    ko: '이 고양이는 이미 떠돌이예요. 거리에서 무슨 일이 있었나요?',
    de: 'Diese Katze ist schon eine Streunerin. Was ist ihr auf der Straße passiert?',
  },
  'how living on the street affects animals': {
    'zh-Hans': '流浪生活怎样影响动物',
    ko: '거리 생활이 동물에게 어떤 영향을 주는지',
    de: 'wie sich das Leben auf der Straße auf Tiere auswirkt',
  },
  'Yes, the cold street made the cat sick.': {
    'zh-Hans': '对，寒冷的街道让猫生病了。',
    ko: '맞아요, 추운 거리 때문에 고양이가 아팠어요.',
    de: 'Ja, die kalte Straße hat die Katze krank gemacht.',
  },
  'Nobody is helping in this note. Read it again.': {
    'zh-Hans': '这条笔记里没有人在帮忙。再读一遍。',
    ko: '이 노트에는 돕는 사람이 없어요. 다시 읽어 보세요.',
    de: 'In dieser Notiz hilft niemand. Lies sie noch einmal.',
  },
  'I like cats': {
    'zh-Hans': '我喜欢猫',
    ko: '내가 고양이를 좋아하기 때문이에요',
    de: 'ich Katzen mag',
  },
  'Cats are great! But say how the note fits the line.': {
    'zh-Hans': '猫很棒！但是要说明这条笔记为什么符合。',
    ko: '고양이는 멋져요! 하지만 노트가 왜 맞는지 말해 보세요.',
    de: 'Katzen sind toll! Aber sag, warum die Notiz dazu passt.',
  },
  'it shows what happened to a cat': {
    'zh-Hans': '它说明了一只猫遇到了什么事',
    ko: '고양이에게 일어난 일을 보여 주기 때문이에요',
    de: 'es zeigt, was einer Katze passiert ist',
  },
  'Why there are strays': {
    'zh-Hans': '为什么会有流浪动物',
    ko: '떠돌이 동물이 생기는 이유',
    de: 'Warum es Streuner gibt',
  },
  'Life on the street': {
    'zh-Hans': '街上的生活',
    ko: '거리에서의 생활',
    de: 'Leben auf der Straße',
  },
  'Some pets get lost and cannot find home.': {
    'zh-Hans': '有些宠物走丢了，找不到家。',
    ko: '어떤 반려동물은 길을 잃고 집을 찾지 못해요.',
    de: 'Manche Haustiere gehen verloren und finden nicht nach Hause.',
  },
  'The pet had a home before. This tells us how it became a stray.': {
    'zh-Hans': '这只宠物以前有家。这说明了它是怎样变成流浪动物的。',
    ko: '이 동물은 전에 집이 있었어요. 어떻게 떠돌이가 되었는지 알려 줘요.',
    de: 'Das Tier hatte früher ein Zuhause. Das zeigt, wie es zum Streuner wurde.',
  },
  'Cold, wet weather can make strays sick.': {
    'zh-Hans': '又冷又湿的天气会让流浪动物生病。',
    ko: '춥고 비 오는 날씨 때문에 떠돌이 동물이 아플 수 있어요.',
    de: 'Kaltes, nasses Wetter kann Streuner krank machen.',
  },
  'What happens to strays outside? This is about life on the street.': {
    'zh-Hans': '流浪动物在外面会遇到什么？这是关于街上的生活。',
    ko: '떠돌이 동물은 밖에서 어떤 일을 겪나요? 이것은 거리에서의 생활에 대한 거예요.',
    de: 'Was passiert Streunern draußen? Hier geht es um das Leben auf der Straße.',
  },
  'Families can adopt a pet from a shelter.': {
    'zh-Hans': '家庭可以从收容所领养宠物。',
    ko: '가족이 보호소에서 동물을 입양할 수 있어요.',
    de: 'Familien können ein Tier aus dem Tierheim adoptieren.',
  },
  'Adopting is something people can do.': {
    'zh-Hans': '领养是人们可以做的事。',
    ko: '입양은 사람들이 할 수 있는 일이에요.',
    de: 'Adoptieren ist etwas, das Menschen tun können.',
  },
  'Some families move and leave a pet behind.': {
    'zh-Hans': '有些家庭搬家时把宠物留下了。',
    ko: '어떤 가족은 이사하면서 반려동물을 두고 가요.',
    de: 'Manche Familien ziehen um und lassen ein Haustier zurück.',
  },
  'Strays cannot always find food.': {
    'zh-Hans': '流浪动物不一定能找到食物。',
    ko: '떠돌이 동물은 먹이를 항상 찾을 수는 없어요.',
    de: 'Streuner finden nicht immer Futter.',
  },
  'What is hard for strays? This is about life on the street.': {
    'zh-Hans': '流浪动物有什么困难？这是关于街上的生活。',
    ko: '떠돌이 동물에게 무엇이 힘들까요? 이것은 거리에서의 생활에 대한 거예요.',
    de: 'Was ist schwer für Streuner? Hier geht es um das Leben auf der Straße.',
  },
  'We can give food and blankets to a shelter.': {
    'zh-Hans': '我们可以给收容所送食物和毯子。',
    ko: '우리는 보호소에 먹이와 담요를 줄 수 있어요.',
    de: 'Wir können einem Tierheim Futter und Decken geben.',
  },
  'Look at two notes: “Some pets get lost and cannot find home” and “Some families move and leave a pet behind.” Your teacher asks: “Why did you group these?”':
    {
      'zh-Hans':
        '看这两条笔记：“有些宠物走丢了，找不到家”和“有些家庭搬家时把宠物留下了”。老师问：“你为什么把它们放在一组？”',
      ko: '두 노트를 보세요: “어떤 반려동물은 길을 잃고 집을 찾지 못해요”와 “어떤 가족은 이사하면서 반려동물을 두고 가요.” 선생님이 물어요: “왜 이것들을 함께 묶었나요?”',
      de: 'Schau dir zwei Notizen an: „Manche Haustiere gehen verloren und finden nicht nach Hause“ und „Manche Familien ziehen um und lassen ein Haustier zurück.“ Deine Lehrkraft fragt: „Warum hast du diese zusammengelegt?“',
    },
  'dogs can be big or small': {
    'zh-Hans': '狗可以很大，也可以很小',
    ko: '개는 클 수도 있고 작을 수도 있어요',
    de: 'Hunde groß oder klein sein können',
  },
  'some strays were pets before': {
    'zh-Hans': '有些流浪动物以前是宠物',
    ko: '어떤 떠돌이 동물은 전에 반려동물이었어요',
    de: 'manche Streuner früher Haustiere waren',
  },
  'Without a name tag, a lost pet may not get home.': {
    'zh-Hans': '没有名牌，走丢的宠物可能回不了家。',
    ko: '이름표가 없으면 길 잃은 반려동물이 집에 못 돌아올 수도 있어요.',
    de: 'Ohne Namensschild kommt ein verlorenes Haustier vielleicht nicht nach Hause.',
  },
  'The pet is lost. This tells us how it can become a stray.': {
    'zh-Hans': '宠物走丢了。这说明它可能怎样变成流浪动物。',
    ko: '반려동물이 길을 잃었어요. 어떻게 떠돌이가 될 수 있는지 알려 줘요.',
    de: 'Das Haustier ist verloren. Das zeigt, wie es zum Streuner werden kann.',
  },
  'Some kittens and puppies are born on the street.': {
    'zh-Hans': '有些小猫和小狗出生在街上。',
    ko: '어떤 새끼 고양이와 강아지는 거리에서 태어나요.',
    de: 'Manche Kätzchen und Welpen werden auf der Straße geboren.',
  },
  'They never had a home. This tells us why there are more strays.': {
    'zh-Hans': '它们从来没有家。这说明为什么流浪动物会变多。',
    ko: '이 동물들은 집이 있었던 적이 없어요. 왜 떠돌이 동물이 늘어나는지 알려 줘요.',
    de: 'Sie hatten nie ein Zuhause. Das zeigt, warum es mehr Streuner gibt.',
  },
  'Busy roads are dangerous for strays.': {
    'zh-Hans': '车多的马路对流浪动物很危险。',
    ko: '차가 많은 길은 떠돌이 동물에게 위험해요.',
    de: 'Viel befahrene Straßen sind gefährlich für Streuner.',
  },
  'Some strays are afraid of people.': {
    'zh-Hans': '有些流浪动物怕人。',
    ko: '어떤 떠돌이 동물은 사람을 무서워해요.',
    de: 'Manche Streuner haben Angst vor Menschen.',
  },
  'How do these strays feel? This is about life on the street.': {
    'zh-Hans': '这些流浪动物有什么感受？这是关于街上的生活。',
    ko: '이 떠돌이 동물은 어떤 기분일까요? 이것은 거리에서의 생활에 대한 거예요.',
    de: 'Wie fühlen sich diese Streuner? Hier geht es um das Leben auf der Straße.',
  },
  'Vets can help so fewer strays are born.': {
    'zh-Hans': '兽医可以帮忙，让出生的流浪动物变少。',
    ko: '수의사는 떠돌이 동물이 덜 태어나도록 도울 수 있어요.',
    de: 'Tierärzte können helfen, damit weniger Streuner geboren werden.',
  },
  'Vets are people who help. This is something people can do.': {
    'zh-Hans': '兽医是帮忙的人。这是人们可以做的事。',
    ko: '수의사는 돕는 사람이에요. 이것은 사람들이 할 수 있는 일이에요.',
    de: 'Tierärzte sind Menschen, die helfen. Das können Menschen tun.',
  },
  'We can tell an adult when a stray needs help.': {
    'zh-Hans': '流浪动物需要帮助时，我们可以告诉大人。',
    ko: '떠돌이 동물에게 도움이 필요하면 어른에게 말할 수 있어요.',
    de: 'Wir können einem Erwachsenen sagen, wenn ein Streuner Hilfe braucht.',
  },
}

export const riverUiTranslations = {
  'Help me get ready for my PYPx! I need to learn what my teacher’s words mean.':
    {
      'zh-Hans': '帮我准备 PYPx 吧！我要弄懂老师说的词是什么意思。',
      ko: 'PYPx 준비를 도와주세요! 선생님 말씀이 무슨 뜻인지 배워야 해요.',
      de: 'Hilf mir, mich auf meine PYPx vorzubereiten! Ich muss lernen, was die Wörter meiner Lehrkraft bedeuten.',
    },
  'You did it! I am ready to talk about my inquiry.': {
    'zh-Hans': '你做到了！我准备好介绍我的探究了。',
    ko: '해냈어요! 이제 내 탐구에 대해 말할 준비가 됐어요.',
    de: 'Du hast es geschafft! Ich bin bereit, über meine Forschung zu sprechen.',
  },
  'Start here': {
    'zh-Hans': '从这里开始',
    ko: '여기서 시작',
    de: 'Hier starten',
  },
  Play: {
    'zh-Hans': '开始玩',
    ko: '시작하기',
    de: 'Spielen',
  },
  'Play again': {
    'zh-Hans': '再玩一次',
    ko: '다시 하기',
    de: 'Noch einmal spielen',
  },
  'Keep going': {
    'zh-Hans': '继续',
    ko: '계속하기',
    de: 'Weitermachen',
  },
  'Panda’s PYPx display': {
    'zh-Hans': '熊猫的 PYPx 展板',
    ko: '판다의 PYPx 전시판',
    de: 'Pandas PYPx-Ausstellungswand',
  },
  'More words you will hear': {
    'zh-Hans': '你还会听到的词',
    ko: '앞으로 듣게 될 다른 말',
    de: 'Weitere Wörter, die du hören wirst',
  },
  'Your teacher says': {
    'zh-Hans': '老师说',
    ko: '선생님 말씀',
    de: 'Deine Lehrkraft sagt',
  },
  'Try again.': {
    'zh-Hans': '再试一次。',
    ko: '다시 해 보세요.',
    de: 'Versuch es noch einmal.',
  },
  'Now help Panda do it': {
    'zh-Hans': '现在来帮熊猫做一做',
    ko: '이제 판다를 도와주세요',
    de: 'Jetzt hilf Panda dabei',
  },
  'Now you say it': {
    'zh-Hans': '现在你来说一说',
    ko: '이제 직접 말해 보세요',
    de: 'Jetzt sagst du es',
  },
  'Build your answer': {
    'zh-Hans': '组成你的回答',
    ko: '대답 만들기',
    de: 'Bau deine Antwort',
  },
  'Say it out loud to someone near you': {
    'zh-Hans': '用英语大声说给身边的人听',
    ko: '옆에 있는 사람에게 영어로 크게 말해 보세요',
    de: 'Sag es jemandem in deiner Nähe laut auf Englisch',
  },
  'I said it!': {
    'zh-Hans': '我说了！',
    ko: '말했어요!',
    de: 'Ich habe es gesagt!',
  },
  'Hear it first': {
    'zh-Hans': '先听一听',
    ko: '먼저 들어 보기',
    de: 'Erst anhören',
  },
  'Back to the river': {
    'zh-Hans': '回到河流',
    ko: '강으로 돌아가기',
    de: 'Zurück zum Fluss',
  },
  'New player': {
    'zh-Hans': '新玩家',
    ko: '새 친구',
    de: 'Neues Spiel',
  },
  'Clear all of Panda’s work?': {
    'zh-Hans': '要清除熊猫的所有作品吗？',
    ko: '판다가 한 것을 모두 지울까요?',
    de: 'Alles von Panda löschen?',
  },
  'Yes, start again': {
    'zh-Hans': '是，重新开始',
    ko: '네, 다시 시작할래요',
    de: 'Ja, neu anfangen',
  },
  'No, keep it': {
    'zh-Hans': '不，保留',
    ko: '아니요, 그대로 둘래요',
    de: 'Nein, behalten',
  },
  'What did my teacher mean?': {
    'zh-Hans': '老师是什么意思？',
    ko: '선생님 말씀은 무슨 뜻일까요?',
    de: 'Was hat meine Lehrkraft gemeint?',
  },
  'All the words are mixed up. Listen, then choose what to do.': {
    'zh-Hans': '所有的词都混在一起了。先听，再选要做什么。',
    ko: '모든 말이 섞여 있어요. 잘 듣고 무엇을 할지 고르세요.',
    de: 'Alle Wörter sind gemischt. Hör zu und wähle dann, was du tun sollst.',
  },
  'What should you do?': {
    'zh-Hans': '你应该做什么？',
    ko: '무엇을 해야 할까요?',
    de: 'Was sollst du tun?',
  },
  'Listen to your teacher': {
    'zh-Hans': '听老师说',
    ko: '선생님 말씀을 들어 보세요',
    de: 'Hör deiner Lehrkraft zu',
  },
  'Show the words': {
    'zh-Hans': '显示文字',
    ko: '글로 보기',
    de: 'Wörter zeigen',
  },
  'That matches:': {
    'zh-Hans': '这个对应的是：',
    ko: '이것에 맞는 말:',
    de: 'Das passt zu:',
  },
  'Listen again.': {
    'zh-Hans': '再听一遍。',
    ko: '다시 들어 보세요.',
    de: 'Hör noch einmal zu.',
  },
  'Next question': {
    'zh-Hans': '下一题',
    ko: '다음 문제',
    de: 'Nächste Frage',
  },
  'See my stars': {
    'zh-Hans': '看看我的星星',
    ko: '내 별 보기',
    de: 'Meine Sterne ansehen',
  },
  'You are ready for your teacher!': {
    'zh-Hans': '你准备好听懂老师的话了！',
    ko: '이제 선생님 말씀을 알아들을 준비가 됐어요!',
    de: 'Du bist bereit für deine Lehrkraft!',
  },
  'You understood every word the first time!': {
    'zh-Hans': '每个词你都一次就听懂了！',
    ko: '모든 말을 한 번에 알아들었어요!',
    de: 'Du hast jedes Wort beim ersten Mal verstanden!',
  },
  'You found every answer. Practise these words again:': {
    'zh-Hans': '你找到了所有答案。再练习一下这些词：',
    ko: '모든 답을 찾았어요. 이 말들을 다시 연습해 보세요:',
    de: 'Du hast jede Antwort gefunden. Übe diese Wörter noch einmal:',
  },
  'You finished the stops! Now try the big challenge.': {
    'zh-Hans': '你完成了所有站点！现在来试试大挑战吧。',
    ko: '모든 정거장을 끝냈어요! 이제 큰 도전을 해 보세요.',
    de: 'Du hast alle Stationen geschafft! Jetzt probier die große Herausforderung.',
  },
  'Best after the three stops': {
    'zh-Hans': '完成三个站点后再玩更好',
    ko: '정거장 세 곳을 끝낸 뒤에 하면 더 좋아요',
    de: 'Am besten nach den drei Stationen',
  },
  'Games to help you remember': {
    'zh-Hans': '帮你记住的游戏',
    ko: '기억하는 데 도움이 되는 게임',
    de: 'Spiele, die dir beim Merken helfen',
  },
  'Sky Panda': {
    'zh-Hans': '飞天熊猫',
    ko: '하늘 판다',
    de: 'Himmels-Panda',
  },
  'River Hop': {
    'zh-Hans': '跳石过河',
    ko: '강 건너 폴짝',
    de: 'Fluss-Hüpfer',
  },
  'Note Gulp': {
    'zh-Hans': '笔记吸吸吸',
    ko: '노트 꿀꺽',
    de: 'Notizen-Schlucker',
  },
  'Tumbling Notes': {
    'zh-Hans': '掉落的笔记',
    ko: '떨어지는 노트',
    de: 'Purzelnde Notizen',
  },
  'Fly to what your teacher means.': {
    'zh-Hans': '飞向老师话里的意思。',
    ko: '선생님 말씀의 뜻을 찾아 날아가세요.',
    de: 'Flieg zu dem, was deine Lehrkraft meint.',
  },
  'Hop along the steps of inquiry in the right order.': {
    'zh-Hans': '按正确的顺序跳过探究的每一步。',
    ko: '탐구 단계를 순서대로 폴짝 건너가세요.',
    de: 'Hüpf in der richtigen Reihenfolge über die Schritte.',
  },
  'Gulp only the notes that fit the line of inquiry.': {
    'zh-Hans': '只吸进符合 “line of inquiry” 的笔记。',
    ko: '“line of inquiry”에 맞는 노트만 꿀꺽 삼키세요.',
    de: 'Schluck nur die Notizen, die zur „line of inquiry“ passen.',
  },
  'Sort each falling note before it lands.': {
    'zh-Hans': '在笔记落地之前把它分好类。',
    ko: '노트가 떨어지기 전에 알맞게 나누세요.',
    de: 'Sortiere jede Notiz, bevor sie landet.',
  },
  'Hold to fly up. Let go to float down.': {
    'zh-Hans': '按住就往上飞，松开就慢慢下降。',
    ko: '누르고 있으면 올라가고, 놓으면 내려와요.',
    de: 'Halten: nach oben fliegen. Loslassen: nach unten schweben.',
  },
  'Hold to move the leaf. Let go to hop to it.': {
    'zh-Hans': '按住让叶子移动，松开就跳过去。',
    ko: '누르고 있으면 나뭇잎이 움직이고, 놓으면 그곳으로 뛰어요.',
    de: 'Halten bewegt das Blatt. Loslassen: Panda hüpft dorthin.',
  },
  'Hold and slide to move Panda. He breathes in while you hold.': {
    'zh-Hans': '按住并滑动来移动熊猫。按住时他会吸气。',
    ko: '누른 채 움직이면 판다가 움직여요. 누르는 동안 숨을 들이마셔요.',
    de: 'Halten und schieben bewegt Panda. Dabei atmet er ein.',
  },
  'Tap a column to move the note. Tap it again to drop it.': {
    'zh-Hans': '点一列来移动笔记，再点一次让它落下。',
    ko: '칸을 누르면 노트가 움직여요. 다시 누르면 떨어져요.',
    de: 'Tippe auf eine Spalte, um die Notiz zu bewegen. Tippe noch einmal, um sie fallen zu lassen.',
  },
  Start: {
    'zh-Hans': '开始',
    ko: '시작',
    de: 'Los',
  },
  Slower: {
    'zh-Hans': '慢一点',
    ko: '더 느리게',
    de: 'Langsamer',
  },
  Pause: {
    'zh-Hans': '暂停',
    ko: '잠깐 멈춤',
    de: 'Pause',
  },
  'Which step comes first?': {
    'zh-Hans': '哪一步最先？',
    ko: '어떤 단계가 가장 먼저일까요?',
    de: 'Welcher Schritt kommt zuerst?',
  },
  'What comes next?': {
    'zh-Hans': '下一步是什么？',
    ko: '다음은 무엇일까요?',
    de: 'Was kommt als Nächstes?',
  },
  'Find what this means': {
    'zh-Hans': '找出它的意思',
    ko: '이 말의 뜻을 찾으세요',
    de: 'Finde heraus, was das bedeutet',
  },
  'Gulp notes about': {
    'zh-Hans': '吸进关于这个的笔记',
    ko: '이것에 대한 노트를 삼키세요',
    de: 'Schluck Notizen zu diesem Thema',
  },
  'Where does this note go?': {
    'zh-Hans': '这条笔记放在哪里？',
    ko: '이 노트는 어디로 갈까요?',
    de: 'Wohin gehört diese Notiz?',
  },
  'Splash! Let go when the leaf is on a stone.': {
    'zh-Hans': '扑通！等叶子到石头上再松开。',
    ko: '풍덩! 나뭇잎이 돌 위에 있을 때 놓으세요.',
    de: 'Platsch! Lass los, wenn das Blatt über einem Stein ist.',
  },
  'You did it!': {
    'zh-Hans': '你做到了！',
    ko: '해냈어요!',
    de: 'Geschafft!',
  },
  'You got everything right!': {
    'zh-Hans': '你全都答对了！',
    ko: '모두 맞혔어요!',
    de: 'Du hattest alles richtig!',
  },
  'Remember these:': {
    'zh-Hans': '记住这些：',
    ko: '이것을 기억하세요:',
    de: 'Merk dir das:',
  },
  'Play another game': {
    'zh-Hans': '玩另一个游戏',
    ko: '다른 게임 하기',
    de: 'Ein anderes Spiel spielen',
  },
  'The inquiry cycle': {
    'zh-Hans': '探究循环',
    ko: '탐구 순환',
    de: 'Der Forschungskreislauf',
  },
  'Choose Panda’s topic': {
    'zh-Hans': '选择熊猫的主题',
    ko: '판다의 주제를 고르세요',
    de: 'Wähle Pandas Thema',
  },
  Level: {
    'zh-Hans': '关卡',
    ko: '단계',
    de: 'Level',
  },
  'Next level': {
    'zh-Hans': '下一关',
    ko: '다음 단계',
    de: 'Nächstes Level',
  },
  'Finish the level before this one first.': {
    'zh-Hans': '先完成前一关。',
    ko: '먼저 앞 단계를 끝내세요.',
    de: 'Schaffe zuerst das Level davor.',
  },
  'Catch the meaning.': {
    'zh-Hans': '抓住意思。',
    ko: '뜻을 잡으세요.',
    de: 'Fang die Bedeutung.',
  },
  'Watch out for storm clouds!': {
    'zh-Hans': '小心乌云！',
    ko: '먹구름을 조심하세요!',
    de: 'Pass auf die Gewitterwolken auf!',
  },
  'Now find the word for each meaning.': {
    'zh-Hans': '现在根据意思找出词语。',
    ko: '이제 뜻에 맞는 말을 찾으세요.',
    de: 'Finde jetzt das Wort zu jeder Bedeutung.',
  },
  'Put the steps in order.': {
    'zh-Hans': '把步骤按顺序排好。',
    ko: '단계를 순서대로 놓으세요.',
    de: 'Bring die Schritte in die richtige Reihenfolge.',
  },
  'The stones move! Read what each step means.': {
    'zh-Hans': '石头会动！读一读每一步的意思。',
    ko: '돌이 움직여요! 각 단계의 뜻을 읽어 보세요.',
    de: 'Die Steine bewegen sich! Lies, was jeder Schritt bedeutet.',
  },
  'What comes before? What comes after?': {
    'zh-Hans': '前一步是什么？后一步是什么？',
    ko: '바로 앞은 무엇일까요? 바로 뒤는 무엇일까요?',
    de: 'Was kommt davor? Was kommt danach?',
  },
  'Gulp three notes for each line.': {
    'zh-Hans': '每条线索吸三条笔记。',
    ko: '각 주제마다 노트를 세 개씩 삼키세요.',
    de: 'Schluck drei Notizen für jedes Thema.',
  },
  'The notes are faster. Gulp four each time.': {
    'zh-Hans': '笔记更快了。每次吸四条。',
    ko: '노트가 더 빨라요. 네 개씩 삼키세요.',
    de: 'Die Notizen sind schneller. Schluck jedes Mal vier.',
  },
  'Surprise! Gulp every note except one kind.': {
    'zh-Hans': '惊喜！除了一种以外，其他笔记都吸进来。',
    ko: '깜짝 놀랄걸요! 한 종류만 빼고 모두 삼키세요.',
    de: 'Überraschung! Schluck alle Notizen außer einer Sorte.',
  },
  'Fill the rows.': {
    'zh-Hans': '把每一行填满。',
    ko: '줄을 채우세요.',
    de: 'Fülle die Reihen.',
  },
  'It starts with stones, and notes fall faster.': {
    'zh-Hans': '一开始就有石头，笔记也掉得更快。',
    ko: '돌이 있는 채로 시작하고, 노트가 더 빨리 떨어져요.',
    de: 'Es liegen schon Steine da, und die Notizen fallen schneller.',
  },
  'The columns swap places!': {
    'zh-Hans': '各列会交换位置！',
    ko: '칸이 자리를 바꿔요!',
    de: 'Die Spalten tauschen die Plätze!',
  },
  'What do we call this?': {
    'zh-Hans': '这叫什么？',
    ko: '이것을 뭐라고 부를까요?',
    de: 'Wie nennen wir das?',
  },
  'What comes after this?': {
    'zh-Hans': '这一步之后是什么？',
    ko: '이것 다음은 무엇일까요?',
    de: 'Was kommt danach?',
  },
  'What comes before this?': {
    'zh-Hans': '这一步之前是什么？',
    ko: '이것 바로 앞은 무엇일까요?',
    de: 'Was kommt davor?',
  },
  'Gulp every note except': {
    'zh-Hans': '除了这个，其他都吸进来',
    ko: '이것만 빼고 모두 삼키세요',
    de: 'Schluck jede Notiz außer',
  },
  'Panda’s costumes': {
    'zh-Hans': '熊猫的服装',
    ko: '판다의 옷장',
    de: 'Pandas Kostüme',
  },
  'Play to earn costumes. Panda wears them everywhere!': {
    'zh-Hans': '玩游戏来赢得服装。熊猫到哪里都会穿着！',
    ko: '게임을 하고 옷을 모으세요. 판다가 어디서나 입어요!',
    de: 'Spiele, um Kostüme zu gewinnen. Panda trägt sie überall!',
  },
  'New costume!': {
    'zh-Hans': '新服装！',
    ko: '새 옷!',
    de: 'Neues Kostüm!',
  },
  'Wear it': {
    'zh-Hans': '穿上',
    ko: '입기',
    de: 'Anziehen',
  },
  'Wearing it': {
    'zh-Hans': '正在穿',
    ko: '입고 있어요',
    de: 'Trägt er gerade',
  },
  Explorer: {
    'zh-Hans': '探险家',
    ko: '탐험가',
    de: 'Entdecker',
  },
  Detective: {
    'zh-Hans': '侦探',
    ko: '탐정',
    de: 'Detektiv',
  },
  Scientist: {
    'zh-Hans': '科学家',
    ko: '과학자',
    de: 'Wissenschaftler',
  },
  'Super Panda': {
    'zh-Hans': '超级熊猫',
    ko: '슈퍼 판다',
    de: 'Super-Panda',
  },
  'PYPx Star': {
    'zh-Hans': 'PYPx 之星',
    ko: 'PYPx 스타',
    de: 'PYPx-Star',
  },
  'Ocean Diver': {
    'zh-Hans': '海洋潜水员',
    ko: '바다 잠수부',
    de: 'Meerestaucher',
  },
  'Animal Vet': {
    'zh-Hans': '动物医生',
    ko: '동물 의사',
    de: 'Tierarzt',
  },
  Teacher: {
    'zh-Hans': '老师',
    ko: '선생님',
    de: 'Lehrkraft',
  },
  'Panda starts with this one.': {
    'zh-Hans': '熊猫一开始就有这一件。',
    ko: '판다가 처음부터 입는 옷이에요.',
    de: 'Damit fängt Panda an.',
  },
  'Win 3 stars in the games.': {
    'zh-Hans': '在游戏中赢得 3 颗星。',
    ko: '게임에서 별 3개를 모으세요.',
    de: 'Gewinne 3 Sterne in den Spielen.',
  },
  'Win 8 stars in the games.': {
    'zh-Hans': '在游戏中赢得 8 颗星。',
    ko: '게임에서 별 8개를 모으세요.',
    de: 'Gewinne 8 Sterne in den Spielen.',
  },
  'Win 16 stars in the games.': {
    'zh-Hans': '在游戏中赢得 16 颗星。',
    ko: '게임에서 별 16개를 모으세요.',
    de: 'Gewinne 16 Sterne in den Spielen.',
  },
  'Win 28 stars in the games.': {
    'zh-Hans': '在游戏中赢得 28 颗星。',
    ko: '게임에서 별 28개를 모으세요.',
    de: 'Gewinne 28 Sterne in den Spielen.',
  },
  'Finish the three stops for The ocean.': {
    'zh-Hans': '完成“海洋”主题的三个站点。',
    ko: '“바다” 주제의 정거장 세 곳을 끝내세요.',
    de: 'Schaffe die drei Stationen zum Thema „Das Meer“.',
  },
  'Finish the three stops for Stray animals.': {
    'zh-Hans': '完成“流浪动物”主题的三个站点。',
    ko: '“떠돌이 동물” 주제의 정거장 세 곳을 끝내세요.',
    de: 'Schaffe die drei Stationen zum Thema „Streunende Tiere“.',
  },
  'Get every word right the first time in “What did my teacher mean?”': {
    'zh-Hans': '在“老师是什么意思？”中，每个词都一次答对。',
    ko: '“선생님 말씀은 무슨 뜻일까요?”에서 모든 말을 한 번에 맞히세요.',
    de: 'Versteh bei „Was hat meine Lehrkraft gemeint?“ jedes Wort beim ersten Mal.',
  },
} satisfies Translations
