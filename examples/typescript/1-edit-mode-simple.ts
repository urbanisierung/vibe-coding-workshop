// Edit Mode Simple (TypeScript)
// Instruction Target: "Add explicit return types to all exported functions in this file; do not change logic."
// Current state: missing explicit return types and some implicit any.

export const greet = (name) => {
  return `Hello, ${name}!`;
};

export function add(a, b) {
  return a + b;
}

export const numbers = [1, 2, 3];

export function sumAll(list) {
  return list.reduce((acc, n) => acc + n, 0);
}
