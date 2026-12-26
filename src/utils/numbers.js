const ARABIC_ZERO_CODE = 0x0660;

/** Replaces Arabic-Indic digits (٠-٩) with their English equivalents. */
export const convertToEnglishNumbers = (text) =>
  text.replace(/[\u0660-\u0669]/g, (digit) =>
    String(digit.charCodeAt(0) - ARABIC_ZERO_CODE)
  );

/** Replaces English digits (0-9) with their Arabic-Indic equivalents. */
export const convertToArabicNumbers = (text) =>
  text.replace(/[0-9]/g, (digit) =>
    String.fromCharCode(ARABIC_ZERO_CODE + Number(digit))
  );

/** Parses the text of a score field; anything that isn't a number becomes 0. */
export const parseScore = (text) => {
  const score = Number(convertToEnglishNumbers(text));
  return isNaN(score) ? 0 : score;
};
