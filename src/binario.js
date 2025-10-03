
function binario(n) {
  let resultado = "";

  if (n === 0) {
    return "0";
  }

  while (n > 0) {
    let resto = n % 2;         
    resultado = resto + resultado; 
    n = Math.floor(n / 2);     
  }
  return resultado;
}

console.log(binario(10)); 
console.log(binario(6));  
console.log(binario(0));  

export default binario;