export const definition = {
  type: "function",
  function: {
    name: "roll_dice",
    description: "Roll dice.",
    parameters: {
      type: "object",
      properties: {
        count: { type: "number", description: "Number of dice (1-100)" },
        sides: { type: "number", description: "Number of sides (2-1000)" }
      },
      required: [],
    },
  },
};
export function run(input) {
  const count = input.count || 1;
  const sides = input.sides || 6;
  if (count < 1 || count > 100 || sides < 2 || sides > 1000) return "Error: invalid dice configuration.";

  const rolls = [];
  let total = 0;
  for (let i = 0; i < count; i++) {
    const roll = Math.floor(Math.random() * sides) + 1;
    rolls.push(roll);
    total += roll;
  }
  return `Rolls: ${rolls.join(", ")}, Total: ${total}`;
}
