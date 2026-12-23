import type { HomeLanguage } from '../homeLanguages'

type Translations = Record<string, Record<HomeLanguage, string>>

/**
 * Home-language support for the places, the story mission and the menus. These
 * are DRAFT translations: ask a fluent speaker to check them.
 */
export const placeContentTranslations = {
  'Base camp': { 'zh-Hans': '大本营', ko: '베이스캠프', de: 'Basislager' },
  'High camp': { 'zh-Hans': '高山营地', ko: '높은 캠프', de: 'Hochlager' },
  'Light up the lab': {
    'zh-Hans': '点亮实验室',
    ko: '실험실에 불 켜기',
    de: 'Bring das Labor zum Leuchten',
  },
  'First stars': {
    'zh-Hans': '第一批星星',
    ko: '첫 번째 별들',
    de: 'Erste Sterne',
  },
  'Bright stars': {
    'zh-Hans': '明亮的星星',
    ko: '밝은 별들',
    de: 'Helle Sterne',
  },
  Inquirer: {
    'zh-Hans': '积极探究的人',
    ko: '탐구하는 사람',
    de: 'Fragende: neugierig und voller Fragen',
  },
  'Someone who is curious and asks questions.': {
    'zh-Hans': '好奇、爱提问的人。',
    ko: '호기심이 많고 질문을 하는 사람.',
    de: 'Jemand, der neugierig ist und Fragen stellt.',
  },
  'Leo sees a strange bug. He asks, “What is it? Where does it live?”': {
    'zh-Hans': '利奥看到一只奇怪的虫子。他问：“这是什么？它住在哪里？”',
    ko: '레오가 이상한 벌레를 봐요. “이게 뭐지? 어디에 살지?” 하고 물어요.',
    de: 'Leo sieht einen seltsamen Käfer. Er fragt: „Was ist das? Wo lebt er?“',
  },
  Knowledgeable: {
    'zh-Hans': '知识渊博的人',
    ko: '지식이 풍부한 사람',
    de: 'Sachkundig',
  },
  'Someone who learns about many things and uses what they know.': {
    'zh-Hans': '学习很多事情，并会运用知识的人。',
    ko: '여러 가지를 배우고 아는 것을 쓰는 사람.',
    de: 'Jemand, der über vieles lernt und sein Wissen nutzt.',
  },
  'Ana has read a lot about volcanoes. She uses facts to help her group.': {
    'zh-Hans': '安娜读了很多关于火山的书。她用这些知识帮助小组。',
    ko: '아나는 화산에 대해 많이 읽었어요. 알게 된 사실로 모둠을 도와요.',
    de: 'Ana hat viel über Vulkane gelesen. Mit Fakten hilft sie ihrer Gruppe.',
  },
  Thinker: {
    'zh-Hans': '勤于思考的人',
    ko: '생각하는 사람',
    de: 'Denkende: denkt gründlich nach',
  },
  'Someone who thinks carefully to solve problems.': {
    'zh-Hans': '认真思考来解决问题的人。',
    ko: '문제를 풀려고 깊이 생각하는 사람.',
    de: 'Jemand, der gründlich nachdenkt, um Probleme zu lösen.',
  },
  'The puzzle is hard. Sam tries to work it out, step by step.': {
    'zh-Hans': '这个谜题很难。山姆一步一步地想办法解开它。',
    ko: '퍼즐이 어려워요. 샘은 한 단계씩 풀어 봐요.',
    de: 'Das Rätsel ist schwer. Sam versucht, es Schritt für Schritt zu lösen.',
  },
  Communicator: {
    'zh-Hans': '善于交流的人',
    ko: '소통하는 사람',
    de: 'Kommunikativ',
  },
  'Someone who shares ideas well and listens to others.': {
    'zh-Hans': '善于表达想法，也会倾听别人的人。',
    ko: '생각을 잘 나누고 다른 사람의 말을 듣는 사람.',
    de: 'Jemand, der Ideen gut mitteilt und anderen zuhört.',
  },
  'Mei explains her idea with words and a drawing. Then she listens to the others.':
    {
      'zh-Hans': '小美用语言和图画解释她的想法，然后听别人说。',
      ko: '메이는 말과 그림으로 생각을 설명해요. 그리고 다른 친구들의 말을 들어요.',
      de: 'Mei erklärt ihre Idee mit Worten und einem Bild. Dann hört sie den anderen zu.',
    },
  Principled: {
    'zh-Hans': '坚持原则的人',
    ko: '원칙을 지키는 사람',
    de: 'Prinzipientreu: ehrlich und fair',
  },
  'Someone who is honest and fair.': {
    'zh-Hans': '诚实、公平的人。',
    ko: '정직하고 공정한 사람.',
    de: 'Jemand, der ehrlich und fair ist.',
  },
  'Omar breaks a rule by accident. He tells the truth about it.': {
    'zh-Hans': '奥马尔不小心违反了规则。他说出了真相。',
    ko: '오마르가 실수로 규칙을 어겼어요. 그 일을 사실대로 말해요.',
    de: 'Omar bricht aus Versehen eine Regel. Er sagt die Wahrheit darüber.',
  },
  'Open-minded': {
    'zh-Hans': '胸襟开阔的人',
    ko: '열린 마음을 가진 사람',
    de: 'Aufgeschlossen',
  },
  'Someone who listens to ideas that are different from their own.': {
    'zh-Hans': '愿意听不同想法的人。',
    ko: '자기 생각과 다른 생각도 듣는 사람.',
    de: 'Jemand, der sich andere Ideen als die eigenen anhört.',
  },
  'Eva and Ben do not agree. Eva says, “Tell me why you like your idea.”': {
    'zh-Hans': '伊娃和本的想法不一样。伊娃说：“告诉我你为什么喜欢你的想法。”',
    ko: '에바와 벤은 생각이 달라요. 에바가 “네 생각이 왜 좋은지 말해 줘”라고 해요.',
    de: 'Eva und Ben sind sich nicht einig. Eva sagt: „Erzähl mir, warum du deine Idee magst.“',
  },
  Caring: { 'zh-Hans': '懂得关爱的人', ko: '배려하는 사람', de: 'Fürsorglich' },
  'Someone who is kind and helps others.': {
    'zh-Hans': '善良、乐于助人的人。',
    ko: '친절하고 다른 사람을 돕는 사람.',
    de: 'Jemand, der freundlich ist und anderen hilft.',
  },
  'A new student is sad. Kai sits with them and helps.': {
    'zh-Hans': '新同学很难过。凯坐在旁边帮助这位同学。',
    ko: '새로 온 친구가 슬퍼해요. 카이가 옆에 앉아서 도와줘요.',
    de: 'Ein neues Kind in der Klasse ist traurig. Kai setzt sich dazu und hilft.',
  },
  'Risk-taker': {
    'zh-Hans': '勇于尝试的人',
    ko: '도전하는 사람',
    de: 'Risikobereit: traut sich etwas zu',
  },
  'Someone who is brave and tries new things.': {
    'zh-Hans': '勇敢、愿意尝试新事物的人。',
    ko: '용감하게 새로운 것을 해 보는 사람.',
    de: 'Jemand, der mutig ist und Neues ausprobiert.',
  },
  'Nina is nervous, but she sings on a stage for the first time.': {
    'zh-Hans': '妮娜很紧张，但她第一次上台唱歌。',
    ko: '니나는 떨리지만 처음으로 무대에서 노래해요.',
    de: 'Nina ist nervös, aber sie singt zum ersten Mal auf einer Bühne.',
  },
  Balanced: {
    'zh-Hans': '全面发展的人',
    ko: '균형 잡힌 사람',
    de: 'Ausgeglichen',
  },
  'Someone who makes time for learning, play and rest.': {
    'zh-Hans': '会安排时间学习、玩耍和休息的人。',
    ko: '배우고 놀고 쉬는 시간을 모두 챙기는 사람.',
    de: 'Jemand, der sich Zeit zum Lernen, Spielen und Ausruhen nimmt.',
  },
  'Tom does his homework, plays outside and goes to bed on time.': {
    'zh-Hans': '汤姆做作业，到外面玩，也按时睡觉。',
    ko: '톰은 숙제를 하고, 밖에서 놀고, 제시간에 자요.',
    de: 'Tom macht Hausaufgaben, spielt draußen und geht pünktlich ins Bett.',
  },
  Reflective: {
    'zh-Hans': '及时反思的人',
    ko: '되돌아보는 사람',
    de: 'Reflektiert',
  },
  'Someone who thinks about what went well and what to do better.': {
    'zh-Hans': '会想一想哪里做得好、哪里可以更好的人。',
    ko: '잘한 점과 더 잘할 점을 생각하는 사람.',
    de: 'Jemand, der überlegt, was gut war und was besser geht.',
  },
  'After her talk, Lily asks, “What was good? What can I change next time?”': {
    'zh-Hans': '演讲后，莉莉问：“哪里做得好？下次我可以改变什么？”',
    ko: '발표가 끝나고 릴리가 물어요. “무엇이 좋았지? 다음에는 무엇을 바꿀까?”',
    de: 'Nach ihrem Vortrag fragt Lily: „Was war gut? Was kann ich nächstes Mal ändern?“',
  },
  'Thinking skills': {
    'zh-Hans': '思考技能',
    ko: '사고 기능',
    de: 'Denkfähigkeiten',
  },
  'Using your mind to solve problems and make ideas.': {
    'zh-Hans': '动脑筋解决问题、想出点子。',
    ko: '머리를 써서 문제를 풀고 아이디어를 내는 것.',
    de: 'Den Kopf benutzen, um Probleme zu lösen und Ideen zu finden.',
  },
  'We compare two answers and decide which one makes more sense.': {
    'zh-Hans': '我们比较两个答案，决定哪一个更有道理。',
    ko: '두 답을 비교하고 어느 것이 더 맞는지 정해요.',
    de: 'Wir vergleichen zwei Antworten und entscheiden, welche mehr Sinn ergibt.',
  },
  'Research skills': {
    'zh-Hans': '研究技能',
    ko: '조사 기능',
    de: 'Recherchefähigkeiten',
  },
  'Finding information and checking that it is true.': {
    'zh-Hans': '查找信息，并检查是不是真的。',
    ko: '정보를 찾고 사실인지 확인하는 것.',
    de: 'Informationen finden und prüfen, ob sie stimmen.',
  },
  'We look in books and on websites. We write down where we found the facts.': {
    'zh-Hans': '我们查书和网站，并写下在哪里找到这些事实。',
    ko: '책과 웹사이트를 찾아봐요. 사실을 어디에서 찾았는지 적어요.',
    de: 'Wir schauen in Büchern und auf Webseiten nach. Wir schreiben auf, woher die Fakten sind.',
  },
  'Communication skills': {
    'zh-Hans': '交流技能',
    ko: '의사소통 기능',
    de: 'Kommunikationsfähigkeiten',
  },
  'Sharing ideas by speaking, writing and listening.': {
    'zh-Hans': '通过说、写和听来交流想法。',
    ko: '말하고 쓰고 들으며 생각을 나누는 것.',
    de: 'Ideen durch Sprechen, Schreiben und Zuhören austauschen.',
  },
  'We practise our talk so that everyone can understand it.': {
    'zh-Hans': '我们练习演讲，让每个人都能听懂。',
    ko: '모두가 이해할 수 있도록 발표를 연습해요.',
    de: 'Wir üben unseren Vortrag, damit alle ihn verstehen.',
  },
  'Social skills': {
    'zh-Hans': '社交技能',
    ko: '사회적 기능',
    de: 'Soziale Fähigkeiten',
  },
  'Working well with other people.': {
    'zh-Hans': '和别人好好合作。',
    ko: '다른 사람들과 잘 협력하는 것.',
    de: 'Gut mit anderen zusammenarbeiten.',
  },
  'We share the jobs in our group and take turns.': {
    'zh-Hans': '我们在小组里分工，轮流来做。',
    ko: '모둠에서 일을 나누고 차례를 지켜요.',
    de: 'Wir teilen die Aufgaben in der Gruppe auf und wechseln uns ab.',
  },
  'Self-management skills': {
    'zh-Hans': '自我管理技能',
    ko: '자기 관리 기능',
    de: 'Selbstmanagement',
  },
  'Looking after your time, your things and your feelings.': {
    'zh-Hans': '管理好自己的时间、物品和情绪。',
    ko: '시간과 물건과 기분을 스스로 잘 돌보는 것.',
    de: 'Auf die eigene Zeit, die eigenen Sachen und Gefühle achten.',
  },
  'I make a plan, pack my bag and finish my work on time.': {
    'zh-Hans': '我制定计划，收拾书包，按时完成作业。',
    ko: '계획을 세우고, 가방을 챙기고, 제시간에 일을 끝내요.',
    de: 'Ich mache einen Plan, packe meine Tasche und werde rechtzeitig fertig.',
  },
  Form: { 'zh-Hans': '形式', ko: '형태', de: 'Form' },
  'What is it like?': {
    'zh-Hans': '它是什么样的？',
    ko: '어떤 모습인가요?',
    de: 'Wie ist es?',
  },
  'We look at an animal shelter. How big is it? What is inside?': {
    'zh-Hans': '我们看一个动物收容所。它有多大？里面有什么？',
    ko: '동물 보호소를 살펴봐요. 얼마나 큰가요? 안에는 무엇이 있나요?',
    de: 'Wir sehen uns ein Tierheim an. Wie groß ist es? Was ist darin?',
  },
  Function: { 'zh-Hans': '功能', ko: '기능', de: 'Funktion' },
  'How does it work?': {
    'zh-Hans': '它是怎样运作的？',
    ko: '어떻게 작동하나요?',
    de: 'Wie funktioniert es?',
  },
  'We look at a recycling machine. What does each part do?': {
    'zh-Hans': '我们看一台回收机器。每个部分有什么用？',
    ko: '재활용 기계를 살펴봐요. 각 부분은 무슨 일을 하나요?',
    de: 'Wir sehen uns eine Recyclingmaschine an. Was macht jedes Teil?',
  },
  Causation: { 'zh-Hans': '原因', ko: '원인과 결과', de: 'Ursache' },
  'Why is it like this?': {
    'zh-Hans': '为什么会这样？',
    ko: '왜 이렇게 되었나요?',
    de: 'Warum ist es so?',
  },
  'Some dogs have no home. What made this happen?': {
    'zh-Hans': '有些狗没有家。是什么造成的？',
    ko: '어떤 개는 집이 없어요. 무엇 때문에 이런 일이 생겼나요?',
    de: 'Manche Hunde haben kein Zuhause. Wodurch ist das passiert?',
  },
  Change: { 'zh-Hans': '变化', ko: '변화', de: 'Wandel' },
  'How is it changing?': {
    'zh-Hans': '它在怎样变化？',
    ko: '어떻게 변하고 있나요?',
    de: 'Wie verändert es sich?',
  },
  'This beach was clean ten years ago. What is different now?': {
    'zh-Hans': '十年前这片海滩很干净。现在有什么不同？',
    ko: '이 바닷가는 10년 전에 깨끗했어요. 지금은 무엇이 다른가요?',
    de: 'Dieser Strand war vor zehn Jahren sauber. Was ist jetzt anders?',
  },
  Connection: { 'zh-Hans': '联系', ko: '연결', de: 'Verbindung' },
  'How is it linked to other things?': {
    'zh-Hans': '它和其他事物有什么联系？',
    ko: '다른 것과 어떻게 이어져 있나요?',
    de: 'Wie hängt es mit anderen Dingen zusammen?',
  },
  'Litter falls in a river. How does this touch the sea and the animals?': {
    'zh-Hans': '垃圾掉进河里。这和大海、动物有什么关系？',
    ko: '쓰레기가 강에 떨어져요. 바다와 동물에게는 어떻게 이어지나요?',
    de: 'Müll fällt in einen Fluss. Was hat das mit dem Meer und den Tieren zu tun?',
  },
  Perspective: { 'zh-Hans': '观点', ko: '관점', de: 'Perspektive' },
  'What do different people think?': {
    'zh-Hans': '不同的人怎么想？',
    ko: '사람마다 어떻게 생각하나요?',
    de: 'Was denken verschiedene Menschen?',
  },
  'A shop owner and a cat lover talk about strays. What does each one say?': {
    'zh-Hans': '一位店主和一位爱猫的人谈论流浪动物。他们各自怎么说？',
    ko: '가게 주인과 고양이를 좋아하는 사람이 떠돌이 동물에 대해 이야기해요. 각자 뭐라고 하나요?',
    de: 'Jemand mit einem Laden und jemand, der Katzen liebt, sprechen über Streuner. Was sagen beide?',
  },
  Responsibility: { 'zh-Hans': '责任', ko: '책임', de: 'Verantwortung' },
  'What should we do?': {
    'zh-Hans': '我们应该做什么？',
    ko: '우리는 무엇을 해야 하나요?',
    de: 'Was sollen wir tun?',
  },
  'We know that litter hurts animals. What is our job now?': {
    'zh-Hans': '我们知道垃圾会伤害动物。现在我们该做什么？',
    ko: '쓰레기가 동물을 아프게 한다는 것을 알아요. 이제 우리가 할 일은 무엇인가요?',
    de: 'Wir wissen, dass Müll Tieren schadet. Was ist jetzt unsere Aufgabe?',
  },
  'Learner Profile Peaks': {
    'zh-Hans': '学习者培养目标山',
    ko: '학습자상 봉우리',
    de: 'Gipfel des Lernerprofils',
  },
  'Who do you want to be? Meet the ten learners.': {
    'zh-Hans': '你想成为怎样的人？来认识十种学习者。',
    ko: '어떤 사람이 되고 싶나요? 열 가지 학습자를 만나 보세요.',
    de: 'Wer möchtest du sein? Lerne die zehn Lernenden kennen.',
  },
  'Climb the mountain with Panda.': {
    'zh-Hans': '和熊猫一起爬山。',
    ko: '판다와 함께 산을 올라요.',
    de: 'Klettere mit Panda auf den Berg.',
  },
  'Which learner is this?': {
    'zh-Hans': '这是哪一种学习者？',
    ko: '이 사람은 어떤 학습자일까요?',
    de: 'Welches Lernerprofil passt?',
  },
  'ATL Skills Lab': {
    'zh-Hans': '学习方法技能实验室',
    ko: 'ATL 기능 실험실',
    de: 'ATL-Labor',
  },
  'How do you learn? Try five kinds of skills.': {
    'zh-Hans': '你是怎样学习的？试试五种技能。',
    ko: '어떻게 배우나요? 다섯 가지 기능을 만나 보세요.',
    de: 'Wie lernst du? Entdecke fünf Arten von Fähigkeiten.',
  },
  'Switch on every light in the lab.': {
    'zh-Hans': '打开实验室里所有的灯。',
    ko: '실험실의 모든 불을 켜세요.',
    de: 'Schalte alle Lichter im Labor an.',
  },
  'Which skills are we using?': {
    'zh-Hans': '我们在用哪一种技能？',
    ko: '우리는 어떤 기능을 쓰고 있나요?',
    de: 'Welche Fähigkeiten benutzen wir?',
  },
  'Concept Compass': {
    'zh-Hans': '概念指南针',
    ko: '개념 나침반',
    de: 'Konzept-Kompass',
  },
  'What can you ask? Meet seven big ideas.': {
    'zh-Hans': '你可以问什么？来认识七个大概念。',
    ko: '무엇을 물어볼 수 있나요? 일곱 가지 큰 개념을 만나 보세요.',
    de: 'Was kannst du fragen? Lerne sieben große Ideen kennen.',
  },
  'Light the stars and find your way.': {
    'zh-Hans': '点亮星星，找到方向。',
    ko: '별을 밝히고 길을 찾아요.',
    de: 'Bring die Sterne zum Leuchten und finde deinen Weg.',
  },
  'Which big idea is this?': {
    'zh-Hans': '这是哪一个大概念？',
    ko: '이것은 어떤 큰 개념일까요?',
    de: 'Welche große Idee ist das?',
  },
  'Be Open-Minded': {
    'zh-Hans': '做个胸襟开阔的人',
    ko: '열린 마음 갖기',
    de: 'Sei aufgeschlossen',
  },
  'Two classmates have different ideas for their shared project.': {
    'zh-Hans': '两个同学对共同的项目有不同的想法。',
    ko: '두 친구가 함께하는 프로젝트에 대해 생각이 달라요.',
    de: 'Zwei Kinder haben verschiedene Ideen für ihr gemeinsames Projekt.',
  },
  'One learner wants a mountain poster. The other wants an ocean poster. They need one project together.':
    {
      'zh-Hans':
        '一个想做高山海报，另一个想做海洋海报。他们需要一起做一个项目。',
      ko: '한 친구는 산 포스터를, 다른 친구는 바다 포스터를 만들고 싶어 해요. 함께 하나를 만들어야 해요.',
      de: 'Ein Kind möchte ein Berg-Plakat, das andere ein Meer-Plakat. Sie brauchen ein gemeinsames Projekt.',
    },
  'Being ready to listen to and think about ideas that are different from your own.':
    {
      'zh-Hans': '愿意倾听并思考和自己不同的想法。',
      ko: '자기 생각과 다른 생각을 듣고 생각해 볼 준비가 되어 있는 것.',
      de: 'Bereit sein, anderen Ideen zuzuhören und über sie nachzudenken.',
    },
  'Listen to ideas that are different from your idea.': {
    'zh-Hans': '听一听和你不同的想法。',
    ko: '네 생각과 다른 생각을 들어 봐요.',
    de: 'Hör dir Ideen an, die anders sind als deine.',
  },
  'Which response makes room for a different idea?': {
    'zh-Hans': '哪种回答能给不同的想法留出空间？',
    ko: '어떤 대답이 다른 생각을 받아들이나요?',
    de: 'Welche Antwort lässt Platz für eine andere Idee?',
  },
  'I want to hear how your idea could work.': {
    'zh-Hans': '我想听听你的想法怎样实现。',
    ko: '네 생각을 어떻게 할 수 있는지 듣고 싶어.',
    de: 'Ich möchte hören, wie deine Idee klappen könnte.',
  },
  'My idea is the only one worth trying.': {
    'zh-Hans': '只有我的想法值得试。',
    ko: '내 생각만 해 볼 가치가 있어.',
    de: 'Nur meine Idee ist es wert, sie auszuprobieren.',
  },
  'A partner suggests a plan you did not expect. What could you do first?': {
    'zh-Hans': '伙伴提出了一个你没想到的计划。你可以先做什么？',
    ko: '짝이 생각하지 못한 계획을 말해요. 먼저 무엇을 할 수 있을까요?',
    de: 'Jemand schlägt dir einen unerwarteten Plan vor. Was könntest du zuerst tun?',
  },
  'Ask them to explain their thinking.': {
    'zh-Hans': '请对方解释自己的想法。',
    ko: '어떤 생각인지 설명해 달라고 해요.',
    de: 'Bitte darum, die Idee zu erklären.',
  },
  'Tell them your plan is already better.': {
    'zh-Hans': '告诉对方你的计划已经更好了。',
    ko: '내 계획이 이미 더 낫다고 말해요.',
    de: 'Sag, dass dein Plan schon besser ist.',
  },
  'That response helps you understand another point of view.': {
    'zh-Hans': '这样回答能帮助你理解别人的看法。',
    ko: '그렇게 하면 다른 사람의 관점을 이해할 수 있어요.',
    de: 'Diese Antwort hilft dir, eine andere Sichtweise zu verstehen.',
  },
  'Try a response that helps you learn more before deciding.': {
    'zh-Hans': '试试能让你先了解更多、再做决定的回答。',
    ko: '정하기 전에 더 알아볼 수 있는 대답을 골라 보세요.',
    de: 'Versuch eine Antwort, mit der du mehr erfährst, bevor du entscheidest.',
  },
  'When could you listen to a different idea this week?': {
    'zh-Hans': '这个星期你什么时候可以听听不同的想法？',
    ko: '이번 주에 언제 다른 생각을 들어 볼 수 있을까요?',
    de: 'Wann könntest du dir diese Woche eine andere Idee anhören?',
  },
  'I can be open-minded when…': {
    'zh-Hans': '我可以在……的时候做到胸襟开阔',
    ko: '나는 …할 때 열린 마음을 가질 수 있어요',
    de: 'Ich kann aufgeschlossen sein, wenn …',
  },
  'You practiced listening before deciding.': {
    'zh-Hans': '你练习了先倾听、再决定。',
    ko: '정하기 전에 먼저 듣는 연습을 했어요.',
    de: 'Du hast geübt, erst zuzuhören und dann zu entscheiden.',
  },
} satisfies Translations

export const placeUiTranslations = {
  'Inquiry River': {
    'zh-Hans': '探究河',
    ko: '탐구의 강',
    de: 'Fluss der Fragen',
  },
  'Learn the words your teacher will say.': {
    'zh-Hans': '学习老师会说的词。',
    ko: '선생님이 하실 말씀을 배워요.',
    de: 'Lerne die Wörter, die deine Lehrkraft sagt.',
  },
  'Your next adventure': {
    'zh-Hans': '你的下一次冒险',
    ko: '다음 모험',
    de: 'Dein nächstes Abenteuer',
  },
  'Let’s go!': { 'zh-Hans': '出发！', ko: '출발!', de: 'Los geht’s!' },
  'Explorer’s map': {
    'zh-Hans': '探险家地图',
    ko: '탐험가의 지도',
    de: 'Karte für Entdecker',
  },
  'Where will your curiosity lead?': {
    'zh-Hans': '你的好奇心会带你去哪里？',
    ko: '호기심이 어디로 데려갈까요?',
    de: 'Wohin führt dich deine Neugier?',
  },
  Home: { 'zh-Hans': '主页', ko: '홈', de: 'Start' },
  Games: { 'zh-Hans': '游戏', ko: '게임', de: 'Spiele' },
  'My Words': { 'zh-Hans': '我的词语', ko: '나의 낱말', de: 'Meine Wörter' },
  Costumes: { 'zh-Hans': '服装', ko: '옷장', de: 'Kostüme' },
  'My Journey': { 'zh-Hans': '我的旅程', ko: '나의 여정', de: 'Meine Reise' },
  'Panda’s Arcade': {
    'zh-Hans': '熊猫游戏厅',
    ko: '판다의 오락실',
    de: 'Pandas Spielhalle',
  },
  'Four games. Three levels each. Win stars and new costumes!': {
    'zh-Hans': '四个游戏，每个三关。赢得星星和新服装！',
    ko: '게임 네 개, 단계는 세 개씩! 별과 새 옷을 모으세요!',
    de: 'Vier Spiele mit je drei Levels. Gewinne Sterne und neue Kostüme!',
  },
  'Choose your words': {
    'zh-Hans': '选择词语',
    ko: '낱말 고르기',
    de: 'Wähle deine Wörter',
  },
  'Inquiry words': {
    'zh-Hans': '探究词语',
    ko: '탐구 낱말',
    de: 'Forscherwörter',
  },
  'Learner words': {
    'zh-Hans': '学习者词语',
    ko: '학습자 낱말',
    de: 'Lerner-Wörter',
  },
  'Skill words': { 'zh-Hans': '技能词语', ko: '기능 낱말', de: 'Fähigkeiten' },
  'Big ideas': { 'zh-Hans': '大概念', ko: '큰 개념', de: 'Große Ideen' },
  'Which word fits?': {
    'zh-Hans': '哪个词合适？',
    ko: '어떤 말이 맞을까요?',
    de: 'Welches Wort passt?',
  },
  'Meet the word': {
    'zh-Hans': '认识这个词',
    ko: '낱말 만나기',
    de: 'Lerne das Wort kennen',
  },
  'Next word': { 'zh-Hans': '下一个词', ko: '다음 낱말', de: 'Nächstes Wort' },
  'I am ready to play': {
    'zh-Hans': '我准备好了',
    ko: '놀 준비가 됐어요',
    de: 'Ich bin bereit zu spielen',
  },
  'Look at the meaning again.': {
    'zh-Hans': '再看看意思。',
    ko: '뜻을 다시 보세요.',
    de: 'Schau dir die Bedeutung noch einmal an.',
  },
  Story: { 'zh-Hans': '故事', ko: '이야기', de: 'Geschichte' },
  'Help two classmates listen to each other.': {
    'zh-Hans': '帮助两个同学互相倾听。',
    ko: '두 친구가 서로의 말을 듣도록 도와주세요.',
    de: 'Hilf zwei Kindern, einander zuzuhören.',
  },
  'You found every word!': {
    'zh-Hans': '你找到了每个词！',
    ko: '모든 낱말을 찾았어요!',
    de: 'Du hast jedes Wort gefunden!',
  },
  'Next adventure': {
    'zh-Hans': '下一次冒险',
    ko: '다음 모험',
    de: 'Nächstes Abenteuer',
  },
  'Fly with these words': {
    'zh-Hans': '带着这些词飞行',
    ko: '이 낱말로 날아 보기',
    de: 'Flieg mit diesen Wörtern',
  },
  'Back to the map': {
    'zh-Hans': '回到地图',
    ko: '지도로 돌아가기',
    de: 'Zurück zur Karte',
  },
  'Collect every word. Tap one to hear it.': {
    'zh-Hans': '收集每个词。点一下就能听。',
    ko: '모든 낱말을 모으세요. 누르면 들을 수 있어요.',
    de: 'Sammle alle Wörter. Tippe eins an, um es zu hören.',
  },
  'Play to collect': {
    'zh-Hans': '去玩来收集',
    ko: '게임하고 모으기',
    de: 'Spielen und sammeln',
  },
  'Fill your explorer’s passport with stamps.': {
    'zh-Hans': '用印章装满你的探险护照。',
    ko: '탐험가 여권을 도장으로 채우세요.',
    de: 'Fülle deinen Entdeckerpass mit Stempeln.',
  },
  Stamps: { 'zh-Hans': '印章', ko: '도장', de: 'Stempel' },
  Stars: { 'zh-Hans': '星星', ko: '별', de: 'Sterne' },
  Words: { 'zh-Hans': '词语', ko: '낱말', de: 'Wörter' },
  'Ocean inquiry': {
    'zh-Hans': '海洋探究',
    ko: '바다 탐구',
    de: 'Meeresforschung',
  },
  'Stray animals inquiry': {
    'zh-Hans': '流浪动物探究',
    ko: '떠돌이 동물 탐구',
    de: 'Streuner-Forschung',
  },
  'You have every stamp! You are ready for the PYPx.': {
    'zh-Hans': '你集齐了所有印章！你已经准备好参加 PYPx 了。',
    ko: '도장을 모두 모았어요! 이제 PYPx 준비가 됐어요.',
    de: 'Du hast alle Stempel! Du bist bereit für die PYPx.',
  },
  'Mountain Guide': {
    'zh-Hans': '高山向导',
    ko: '산 안내자',
    de: 'Bergführer',
  },
  Inventor: { 'zh-Hans': '发明家', ko: '발명가', de: 'Erfinder' },
  Stargazer: { 'zh-Hans': '观星者', ko: '별 관찰자', de: 'Sternengucker' },
  'Finish both camps on Learner Profile Peaks.': {
    'zh-Hans': '完成学习者培养目标山的两个营地。',
    ko: '학습자상 봉우리의 캠프 두 곳을 끝내세요.',
    de: 'Schaffe beide Lager auf den Gipfeln des Lernerprofils.',
  },
  'Light up the ATL Skills Lab.': {
    'zh-Hans': '点亮学习方法技能实验室。',
    ko: 'ATL 기능 실험실에 불을 켜세요.',
    de: 'Bring das ATL-Labor zum Leuchten.',
  },
  'Light all the stars on the Concept Compass.': {
    'zh-Hans': '点亮概念指南针的所有星星。',
    ko: '개념 나침반의 별을 모두 밝히세요.',
    de: 'Bring alle Sterne am Konzept-Kompass zum Leuchten.',
  },
  'Win 3 stars.': {
    'zh-Hans': '赢得 3 颗星。',
    ko: '별 3개를 모으세요.',
    de: 'Gewinne 3 Sterne.',
  },
  'Win 8 stars.': {
    'zh-Hans': '赢得 8 颗星。',
    ko: '별 8개를 모으세요.',
    de: 'Gewinne 8 Sterne.',
  },
  'Win 16 stars.': {
    'zh-Hans': '赢得 16 颗星。',
    ko: '별 16개를 모으세요.',
    de: 'Gewinne 16 Sterne.',
  },
  'Win 28 stars.': {
    'zh-Hans': '赢得 28 颗星。',
    ko: '별 28개를 모으세요.',
    de: 'Gewinne 28 Sterne.',
  },
  'Let’s help them': {
    'zh-Hans': '我们来帮忙',
    ko: '우리가 도와줘요',
    de: 'Helfen wir ihnen',
  },
  'Today’s power word': {
    'zh-Hans': '今天的重点词',
    ko: '오늘의 핵심 낱말',
    de: 'Das starke Wort von heute',
  },
  'Show Simple English': {
    'zh-Hans': '显示简单英语',
    ko: '쉬운 영어로 보기',
    de: 'Einfaches Englisch zeigen',
  },
  'Show full English': {
    'zh-Hans': '显示完整英语',
    ko: '원래 영어로 보기',
    de: 'Ganzes Englisch zeigen',
  },
  'I understand': {
    'zh-Hans': '我明白了',
    ko: '이해했어요',
    de: 'Ich verstehe',
  },
  'Not yet': { 'zh-Hans': '还没做到', ko: '아직은 아니에요', de: 'Noch nicht' },
  'Try a choice': {
    'zh-Hans': '来选一选',
    ko: '골라 보기',
    de: 'Wähle selbst',
  },
  'Keep exploring': {
    'zh-Hans': '继续探索',
    ko: '계속 탐험하기',
    de: 'Weiter erkunden',
  },
  'Finish my mission': {
    'zh-Hans': '完成任务',
    ko: '미션 끝내기',
    de: 'Meine Mission beenden',
  },
  'Mission complete!': {
    'zh-Hans': '任务完成！',
    ko: '미션 완료!',
    de: 'Mission geschafft!',
  },
  'This practice answer stays on this screen and is not saved.': {
    'zh-Hans': '这个练习答案只留在屏幕上，不会保存。',
    ko: '이 연습 답은 화면에만 있고 저장되지 않아요.',
    de: 'Diese Übungsantwort bleibt nur auf dem Bildschirm und wird nicht gespeichert.',
  },
  'This path is not on the map.': {
    'zh-Hans': '地图上没有这条路。',
    ko: '이 길은 지도에 없어요.',
    de: 'Dieser Weg ist nicht auf der Karte.',
  },
} satisfies Translations
