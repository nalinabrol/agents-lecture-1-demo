// Half 1: the menu card the model reads.
export const definition = {
  type: "function",
  function: {
    name: "roll_dice",
    description:
      "Roll dice and get truly random results. Use it whenever the user asks to roll dice, instead of making up numbers.",
    parameters: {
      type: "object",
      properties: {
        count: { type: "integer", description: "How many dice to roll (1-100, default 1)" },
        sides: { type: "integer", description: "Sides on each die (2-1000, default 6)" },
      },
      required: [],
    },
  },
};

// Half 2: the code our program runs.
export function run(input) {
  const count = input?.count ?? 1;
  const sides = input?.sides ?? 6;

  // The model chose these values, so check them.
  if (!Number.isInteger(count) || count < 1 || count > 100) {
    return "Error: count must be a whole number from 1 to 100.";
  }
  if (!Number.isInteger(sides) || sides < 2 || sides > 1000) {
    return "Error: sides must be a whole number from 2 to 1000.";
  }

  const rolls = [];
  let total = 0;
  for (let i = 0; i < count; i++) {
    const roll = Math.floor(Math.random() * sides) + 1;
    rolls.push(roll);
    total += roll;
  }

  return JSON.stringify({ rolls, total });
}