// COPY THIS FILE to tools/<tool_name>.js, e.g. tools/roll_dice.js.
// The file name must match the name in the definition.

// Half 1: the menu card. This is the only part the model sees,
// so say clearly WHAT the tool does and WHEN to use it.
export const definition = {
  type: "function",
  function: {
    name: "tool_name",
    description: "What it does, and when to use it.",
    parameters: {
      type: "object",
      properties: {
        example: { type: "string", description: "What this input is" },
      },
      required: ["example"],
    },
  },
};

// Half 2: the code YOUR program runs. The model chose the input, so check it.
// Always give back a string. It can be async if it uses fetch().
export function run(input) {
  return "You sent: " + input.example;
}
