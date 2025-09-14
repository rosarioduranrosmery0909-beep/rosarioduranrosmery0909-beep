import { expect, test } from 'vitest';
import { suma, resta, mult, div } from '../src/operations';

test('La suma de 5 y 3 es 8', () => {
  expect(suma(5, 3)).toBe(8);
});

test('La resta de 5 y 3 es 2', () => {
  expect(resta(5, 3)).toBe(2);
});

test('La multiplicación de 5 y 3 es 15', () => {
  expect(mult(5, 3)).toBe(15);
});

test('La división de 6 y 3 es 2', () => {
  expect(div(6, 3)).toBe(2);
});

test('La división por cero lanza undefined', () => {
  expect(div(6, 0)).toBeUndefined();
});
