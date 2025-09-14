import { expect, test } from 'vitest';
import primo from '../src/primo.js';

test('primo de 1 es false', () => {
  expect(primo(1)).toBe(false);
});

test('primo de 2 es true', () => {
  expect(primo(2)).toBe(true);
});

test('primo de 3 es true', () => {
  expect(primo(3)).toBe(true);
});

test('primo de 4 es false', () => {
  expect(primo(4)).toBe(false);
});

test('primo de 29 es true', () => {
  expect(primo(29)).toBe(true);
});

test('primo de 100 es false', () => {
  expect(primo(100)).toBe(false);
});

test('primo de -5 es false', () => {
  expect(primo(-5)).toBe(false);
});

test('primo de 0 es false', () => {
  expect(primo(0)).toBe(false);
});

test('primo de 97 es true', () => {
  expect(primo(97)).toBe(true);
});
