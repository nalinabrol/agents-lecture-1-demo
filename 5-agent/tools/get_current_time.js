export const definition = {
  type: "function",
  function: {
    name: "get_current_time",
    description: "Returns the current date and time in the specified timezone.",
    parameters: {
      type: "object",
      properties: {
        timezone: { type: "string", description: "Timezone, e.g. Asia/Kolkata or America/New_York. Default is Asia/Kolkata" },
      },
      required: [],
    },
  },
};

export function run(input) {
  const tz = input.timezone || "Asia/Kolkata";
  try {
    return new Date().toLocaleString("en-IN", { timeZone: tz });
  } catch (error) {
    return `Error: Invalid timezone "${tz}".`;
  }
}
