/**
 * Dekoduje HTML entities w tekście z API Open Trivia DB
 */
export function decodeHtmlEntities(text) {
  if (!text) return ''
  const textarea = document.createElement('textarea')
  textarea.innerHTML = text
  return textarea.value
}
