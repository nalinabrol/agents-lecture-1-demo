// A ready-made tool, to copy from.

export const definition = {
  type: "function",
  function: {
    name: "calculator",
    description:
      "Do exact arithmetic on two numbers. Use it for any math instead of working it out yourself.",
    parameters: {
      type: "object",
      properties: {
        a: { type: "number", description: "The first number" },
        b: { type: "number", description: "The second number" },
        operation: {
          type: "string",
          enum: ["add", "subtract", "multiply", "divide"],
          description: "What to do with the two numbers",
        },
      },
      required: ["a", "b", "operation"],
    },
  },
};

export function run({ a, b, operation }) {
  if (typeof a !== "number" || typeof b !== "number") {
    return "Error: a and b must both be numbers.";
  }
  if (operation === "add") return String(a + b);
  if (operation === "subtract") return String(a - b);
  if (operation === "multiply") return String(a * b);
  if (operation === "divide") {
    if (b === 0) return "Error: cannot divide by zero.";
    return String(a / b);
  }
  return 'Error: operation must be "add", "subtract", "multiply" or "divide".';
}
