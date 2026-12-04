/**
 * The festive season: 1 December to 6 January. The page's Christmas touches (snow, confetti, the
 * logo's hat, the lights) only show in it, so nothing needs switching off in January.
 */
export function isFestive(date = new Date()) {
  const month = date.getMonth();
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
}

/** Read once when the page loads. */
export const festive = isFestive();
