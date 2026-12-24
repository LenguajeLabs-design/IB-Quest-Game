type Part = { id: string; starter: string; text: string | undefined }

/** Joins the parts a child picked into one answer. */
export const sayAnswer = (parts: Part[]) =>
  parts
    .map(({ starter, text }) => `${starter} ${text ?? '…'}`)
    .join(' ')
    .replace(/ I notice/, '. I notice')
    .concat('.')
