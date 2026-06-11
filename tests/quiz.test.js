import { describe, it, expect } from 'vitest';
import { calculateResultIndex, QUIZ_QUESTIONS } from '../quiz.js';
import { PARADIGMS } from '../data.js';

describe('логика анкеты (quiz.js)', () => {
  it('функция calculateResultIndex корректно считает среднее', () => {
    expect(calculateResultIndex([0, 0, 0])).toBe(0);
    expect(calculateResultIndex([5, 5, 5])).toBe(5);
    expect(calculateResultIndex([0, 5, 5])).toBe(3); // (0+5+5)/3 = 3.33 -> 3
    expect(calculateResultIndex([0, 1, 2])).toBe(1); // (0+1+2)/3 = 1
  });

  it('результат входит в диапазон индексов PARADIGMS', () => {
    const maxScore = 5;
    const scores = [maxScore, maxScore, maxScore];
    const resultIndex = calculateResultIndex(scores);
    expect(resultIndex).toBeLessThan(PARADIGMS.length);
    expect(PARADIGMS[resultIndex]).toBeDefined();
  });

  it('структура вопросов корректна', () => {
    expect(QUIZ_QUESTIONS.length).toBe(3);
    for (const q of QUIZ_QUESTIONS) {
      expect(q.question.length).toBeGreaterThan(0);
      expect(q.options.length).toBe(6);
      for (const opt of q.options) {
        expect(opt.text.length).toBeGreaterThan(0);
        expect(opt.score).toBeGreaterThanOrEqual(0);
        expect(opt.score).toBeLessThanOrEqual(5);
      }
    }
  });
});
