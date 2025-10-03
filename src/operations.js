export const suma = (a, b) => {
  return a + b;
};

export const resta = (a, b) => {
  return a - b;
};

export const mult = (a, b) => {
  return a * b;
};

export const div = (a, b) => {
  if (b === 0) {
    return undefined;
  }
  return a / b;
};