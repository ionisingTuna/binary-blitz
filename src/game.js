export function generateQuestion(difficulty, random = Math.random) {
  const isBinaryToDecimal = random() > 0.5;
  const max = difficulty <= 2 ? 15 : difficulty <= 4 ? 31 : difficulty <= 6 ? 63 : difficulty <= 8 ? 127 : 255;
  const number = Math.floor(random() * max) + 1;
  const binary = number.toString(2);
  const decimal = number.toString(10);

  return isBinaryToDecimal
    ? { type: 'bin2dec', question: binary, answer: decimal }
    : { type: 'dec2bin', question: decimal, answer: binary };
}

export function isCorrectAnswer(question, answer) {
  return answer.trim() === question.answer;
}
