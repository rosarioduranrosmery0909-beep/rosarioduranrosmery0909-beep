import { expect, test } from 'vitest';
import primo from '../src/poligono.js';

test('Area de un cuadrado de lado 4 es 16', () => {
  expect(primo('cuadrado', 4, 4)).toBe(16);
});

test('Area de un triangulo de base 4 y altura 3 es 6', () => {
  expect(primo('triangulo', 4, 3)).toBe(6);
});

test('Area de un triangulo de base 10 y altura 5 es 25', () => {
  expect(primo('triangulo', 10, 5)).toBe(25);
});

test('Area de un poligono desconocido retorna undefined', () => {
  expect(primo('pentagono', 10, 5)).toBeUndefined();
});

test('Area de un cuadrado con lado 0 es 0', () => {
  expect(primo('cuadrado', 0, 0)).toBe(0);
});
