function poligono(tipo, base, altura) {
  if (tipo === 'triangulo') {
    return (base * altura) / 2;
  }
  if (tipo === 'cuadrado') {
    return base * altura;
  }
  return undefined;
}

export default poligono;