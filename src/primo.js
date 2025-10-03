/**
 *
 * @param {number} n Numero primo
 * @returns {boolean} devuelve true si es primo, false si no lo es
 */
export default function primo(n) {
  if (n <= 1) return false;

  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}