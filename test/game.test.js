import assert from 'node:assert/strict';
import { test } from 'node:test';
import { generateQuestion, isCorrectAnswer } from '../src/game.js';

const generator = (...values) => () => values.shift();

test('generates both conversion directions', () => {
  assert.deepEqual(generateQuestion(1, generator(1, 0.999)), { type: 'bin2dec', question: '1111', answer: '15' });
  assert.deepEqual(generateQuestion(1, generator(0, 0.999)), { type: 'dec2bin', question: '15', answer: '1111' });
});

test('honours the inclusive bounds for each level', () => {
  for (const [level, max] of [[1, 15], [2, 15], [3, 31], [4, 31], [5, 63], [6, 63], [7, 127], [8, 127], [9, 255]]) {
    assert.equal(generateQuestion(level, generator(0, 0)).question, '1');
    assert.equal(generateQuestion(level, generator(0, 0.999)).question, String(max));
  }
});

test('trims input but rejects a wrong conversion or an empty answer', () => {
  const question = generateQuestion(1, generator(0, 0.999));
  assert.equal(isCorrectAnswer(question, ' 1111 '), true);
  assert.equal(isCorrectAnswer(question, '1110'), false);
  assert.equal(isCorrectAnswer(question, '  '), false);
});
