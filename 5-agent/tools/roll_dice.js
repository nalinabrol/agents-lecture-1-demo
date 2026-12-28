// COPY THIS FILE to tools/<tool_name>.js, e.g. tools/roll_dice.js.
// The file name must match the name in the definition.
// Then add your tool to the list in load-tools.js.

// Half 1: the menu card. This is the only part the model sees,
// so say clearly WHAT the tool does and WHEN to use it.
export const definition = {
  type: "function",
  function: {
    name: "roll_dice",
    description: "Rolls dice and returns each roll and the total. Use it when the user asks to roll dice.",
    parameters: {
      type: "object",
      properties: {
        count: { type: "number", description: "How many dice, 1 to 100. Default 1" },
        sides: { type: "number", description: "Sides on each die, 2 to 1000. Default 6" },
      },
      required: [],
    },
  },
};

export function run(input) {
  const count = Number(input.count ?? 1);
  const sides = Number(input.sides ?? 6);

  if (!Number.isInteger(count) || count < 1 || count > 100) {
    return "Error: count must be a whole number from 1 to 100";
  }
  if (!Number.isInteger(sides) || sides < 2 || sides > 1000) {
    return "Error: sides must be a whole number from 2 to 1000";
  }

  const rolls = [];
  for (let i = 0; i < count; i++) {
    rolls.push(Math.floor(Math.random() * sides) + 1);
  }
  const total = rolls.reduce((sum, n) => sum + n, 0);

  return "Rolls: " + rolls.join(", ") + ". Total: " + total;
}


