'use strict'

;(() => {
  const content = window.discoveryContent
  const languages = ['en', 'zh', 'ko', 'de']
  const voiceLanguages = ['en-US', 'zh-CN', 'ko-KR', 'de-DE']
  const selected = document.getElementById('lang')
  const get = (id) => document.getElementById(id)
  const make = (tag, className, value) => {
    const element = document.createElement(tag)
    if (className) element.className = className
    if (value !== undefined) element.textContent = value
    return element
  }
  let language = 0
  let stage = 0
  let example = 0
  const explored = new Set()
  const localize = (values) => values[language] || values[0]
  const t = (key) => localize(content.ui[key])
  const setText = (id, value) => { get(id).textContent = value }
  const stopSpeech = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  }
  const speak = (value, voiceIndex) => {
    const status = get('speech-status')
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      status.textContent = t('noSpeech')
      return
    }
    stopSpeech()
    const utterance = new SpeechSynthesisUtterance(value)
    utterance.lang = voiceLanguages[voiceIndex]
    const voices = window.speechSynthesis.getVoices()
    const matching = voices.filter((voice) => voice.lang.toLowerCase().startsWith(languages[voiceIndex]))
    const voice = matching.find((item) => item.localService) || matching[0]
    if (voice) utterance.voice = voice
    // Speak only the published lesson text; no learner input is collected or sent.
    utterance.rate = 0.85
    utterance.onerror = () => { status.textContent = t('noSpeech') }
    utterance.onstart = () => { status.textContent = t('speaking') }
    utterance.onend = () => { status.textContent = '' }
    window.speechSynthesis.speak(utterance)
  }

  function renderStageButtons() {
    const buttons = content.stageData.map((item, index) => {
      const button = make('button', 'stage')
      button.type = 'button'
      button.setAttribute('aria-pressed', String(stage === index))
      button.setAttribute('aria-label', (index + 1) + '. ' + localize(item.title) + ' — ' + localize(item.question))
      const top = make('span', 'stage-top')
      const icon = make('span', 'stage-icon', item.icon)
      icon.setAttribute('aria-hidden', 'true')
      top.append(icon, make('span', 'stage-index', String(index + 1).padStart(2, '0')))
      if (explored.has(index)) {
        const check = make('span', 'stage-check', '✓')
        check.setAttribute('aria-label', t('marked'))
        top.append(check)
      }
      button.append(top, make('span', 'stage-name', localize(item.title)), make('span', 'stage-hint', localize(item.question)))
      button.addEventListener('click', () => changeStage(index, true))
      return button
    })
    get('stages').replaceChildren(...buttons)
    setText('progress', explored.size + ' / 6 ' + t('progress'))
  }

  function renderExample() {
    const tabs = content.examples.map((name, index) => {
      const button = make('button', '', localize(name))
      button.type = 'button'
      button.setAttribute('aria-pressed', String(index === example))
      button.addEventListener('click', () => {
        stopSpeech()
        example = index
        renderExample()
        get('example-tabs').children[index].focus()
      })
      return button
    })
    get('example-tabs').replaceChildren(...tabs)
    setText('example-name', localize(content.examples[example]))
    setText('example-content', localize(content.stageData[stage].examples[example]))
    setText('example-focus', localize(content.focus[example]))
    // Original field-guide mosaics contain six distinct inquiry-stage scenes.
    const picture = get('example-picture')
    const tile = example === 1 ? 1 : stage
    picture.style.backgroundImage = example === 0 ? 'url("./assets/app.webp")' : 'url("./assets/science.webp")'
    picture.style.backgroundSize = '300% 200%'
    picture.style.backgroundPosition = ((tile % 3) * 50) + '% ' + (Math.floor(tile / 3) * 100) + '%'
    picture.setAttribute('aria-label', localize(content.examples[example]) + ' — ' + localize(content.stageData[stage].title))
  }

  function renderDetail() {
    const item = content.stageData[stage]
    setText('stage-number', t('stage') + ' ' + (stage + 1) + ' / 6')
    setText('stage-title', localize(item.title))
    setText('stage-question', localize(item.question))
    setText('stage-description', localize(item.description))
    get('tasks').replaceChildren(...item.tasks.map((task) => make('li', '', localize(task))))
    get('frames').replaceChildren(...item.frames.map((frame) => {
      const card = make('div', 'frame')
      const english = make('div', '', frame[0])
      english.lang = 'en'
      card.append(english)
      if (language !== 0) card.append(make('div', 'translation', localize(frame)))
      return card
    }))
    get('vocab').replaceChildren(...item.vocab.map(([word, zh, ko, de, en]) => {
      const row = make('div', 'vocab-item')
      const copy = make('div')
      const english = make('strong', '', word)
      english.lang = 'en'
      copy.append(english, make('div', 'word-gloss', [en, zh, ko, de][language]))
      const button = make('button', 'speak-word', '🔊')
      button.type = 'button'
      button.setAttribute('aria-label', t('vocabSpeak') + ': ' + word)
      button.addEventListener('click', () => speak(word, 0))
      row.append(copy, button)
      return row
    }))
    setText('reflection', localize(item.check))
    get('complete').textContent = explored.has(stage) ? t('marked') : t('mark')
    get('complete').setAttribute('aria-pressed', String(explored.has(stage)))
    get('prev').disabled = stage === 0
    get('next').disabled = stage === content.stageData.length - 1
    renderExample()
  }

  function changeStage(index, moveFocus) {
    if (index < 0 || index >= content.stageData.length) return
    stopSpeech()
    stage = index
    renderStageButtons()
    renderDetail()
    if (moveFocus) {
      get('stage-title').focus({ preventScroll: true })
      get('stage-detail').scrollIntoView({ block: 'start' })
    }
  }

  function renderMission() {
    get('mission').replaceChildren(...content.missions.map(([title, question], index) => {
      const card = make('article', 'mission')
      card.append(make('span', 'mission-number', String(index + 1).padStart(2, '0')), make('h3', '', localize(title)), make('p', '', localize(question)))
      return card
    }))
    get('actions').replaceChildren(...content.actions.map(([title, description]) => {
      const card = make('div', 'action')
      card.append(make('strong', '', localize(title)), make('p', '', localize(description)))
      return card
    }))
  }

  function renderLanguage() {
    document.documentElement.lang = languages[language] === 'zh' ? 'zh-Hans' : languages[language]
    document.querySelectorAll('[data-t]').forEach((element) => { element.textContent = t(element.dataset.t) })
    document.querySelectorAll('[data-alt]').forEach((element) => { element.alt = t(element.dataset.alt) })
    document.querySelectorAll('a[href$=".pdf"]').forEach((element) => { element.title = t('pdfEnglish') })
    get('stages').setAttribute('aria-label', t('journey'))
    get('example-tabs').setAttribute('aria-label', t('exampleTitle'))
    renderStageButtons()
    renderDetail()
    renderMission()
  }

  selected.addEventListener('change', () => {
    stopSpeech()
    const index = languages.indexOf(selected.value)
    language = index < 0 ? 0 : index
    renderLanguage()
  })
  get('prev').addEventListener('click', () => changeStage(stage - 1, true))
  get('next').addEventListener('click', () => changeStage(stage + 1, true))
  get('complete').addEventListener('click', () => {
    if (explored.has(stage)) explored.delete(stage)
    else explored.add(stage)
    renderStageButtons()
    get('complete').textContent = explored.has(stage) ? t('marked') : t('mark')
    get('complete').setAttribute('aria-pressed', String(explored.has(stage)))
  })
  get('speak').addEventListener('click', () => {
    const item = content.stageData[stage]
    const text = [localize(item.title), localize(item.question), localize(item.description), ...item.tasks.map(localize), localize(item.examples[example]), localize(item.check)].join('. ')
    speak(text, language)
  })
  window.addEventListener('pagehide', stopSpeech)
  renderLanguage()
})()
