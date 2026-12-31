export const definition = {
  type: "function",
  function: {
    name: "unit_converter",
    description: "Converts km↔miles, °C↔°F, and kg↔lb.",
    parameters: {
      type: "object",
      properties: {
        value: { type: "number", description: "The value to convert" },
        from: { type: "string", enum: ["km", "miles", "c", "f", "kg", "lb"], description: "Unit to convert from" },
        to: { type: "string", enum: ["km", "miles", "c", "f", "kg", "lb"], description: "Unit to convert to" },
      },
      required: ["value", "from", "to"],
    },
  },
};

export function run(input) {
  const { value, from, to } = input;
  const formulas = {
    "km->miles": (v) => v * 0.621371,
    "miles->km": (v) => v / 0.621371,
    "c->f": (v) => (v * 9) / 5 + 32,
    "f->c": (v) => ((v - 32) * 5) / 9,
    "kg->lb": (v) => v * 2.20462,
    "lb->kg": (v) => v / 2.20462,
  };

  const key = `${from}->${to}`;
  if (formulas[key]) {
    return `${value} ${from} = ${formulas[key](value).toFixed(2)} ${to}`;
  }
  return `Error: Cannot convert ${from} to ${to}.`;
}
