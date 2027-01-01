export const definition = {
  type: "function",
  function: {
    name: "roll_dice",
    description: "Roll dice and return each dice result and the total.",
    parameters: {
      type: "object",
      properties: {
        count: {
          type: "integer",
          description: "Number of dice to roll, from 1 to 100. Default is 1."
        },
        sides: {
          type: "integer",
          description: "Number of sides on each die, from 2 to 1000. Default is 6."
        }
      },
      required: []
    }
  }
};

export function run(input) {
  const count = input.count ?? 1;
  const sides = input.sides ?? 6;

  if (!Number.isInteger(count) || count < 1 || count > 100) {
    return "Error: count must be an integer between 1 and 100.";
  }

  if (!Number.isInteger(sides) || sides < 2 || sides > 1000) {
    return "Error: sides must be an integer between 2 and 1000.";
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