export const definition = {
  type: "function",
  function: {
    name: "get_current_time",
    description: "Get the current date and time, optionally for a timezone (default Asia/Kolkata).",
    parameters: {
      type: "object",
      properties: {
        timezone: { type: "string", description: "The timezone to get the time for, e.g., 'America/New_York'" }
      },
      required: [],
    },
  },
};
export function run(input) {
  try {
    const tz = input.timezone || "Asia/Kolkata";
    return new Date().toLocaleString("en-IN", { timeZone: tz });
  } catch (e) {
    return `Error: invalid timezone "${input.timezone}".`;
  }
}
