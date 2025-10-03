// Haz una función que calcule el factorial de un número n (n!), retornar undefined si n es negativo
/**
 *
 * @param {number} n Número para calcular su factorial
 * @returns {number} Factorial de n
 */
function factorial(n) {
  // Si n es negativo, retornar undefined
  if (n < 0) {
    return undefined;
  }
  
  // El factorial de 0 es 1 por definición
  if (n === 0) {
    return 1;
  }
  
  // Calcular factorial para números positivos
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  
  return result;
}

export default factorial;