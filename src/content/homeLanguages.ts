export const homeLanguages = [
  { id: 'zh-Hans', name: '中文', short: '中', voice: 'zh-CN' },
  { id: 'ko', name: '한국어', short: '한', voice: 'ko-KR' },
  { id: 'de', name: 'Deutsch', short: 'DE', voice: 'de-DE' },
] as const

export type HomeLanguage = (typeof homeLanguages)[number]['id']

export function findHomeLanguage(id: string | null) {
  return homeLanguages.find((language) => language.id === id)
}
