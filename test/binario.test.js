import { expect, test } from 'vitest';
import binario from '../src/binario.js';

test('El binario de 0 es 0', () => {
  expect(binario(0)).toBe('0');
});

test('El binario de 1 es 1', () => {
  expect(binario(1)).toBe('1');
});

test('El binario de 15 es 1111', () => {
  expect(binario(15)).toBe('1111');
});

test('El binario de 36 es 100100', () => {
  expect(binario(36)).toBe('100100');
});

test('El binario de 255 es 11111111', () => {
  expect(binario(255)).toBe('11111111');
});
