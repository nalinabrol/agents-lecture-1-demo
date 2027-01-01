export const definition = {
  type: "function",
  function: {
    name: "get_current_time",
    description: "Get the current date and time. Use this when the user asks for the current time or date.",
    parameters: {
      type: "object",
      properties: {
        timezone: {
          type: "string",
          description: "Timezone name, for example Asia/Kolkata"
        }
      },
      required: []
    }
  }
};

export function run(input) {
  const timezone = input.timezone || "Asia/Kolkata";

  try {
    const date = new Date();

    const result = new Intl.DateTimeFormat("en-IN", {
      timeZone: timezone,
      dateStyle: "full",
      timeStyle: "long"
    }).format(date);

    return result;
  } catch (error) {
    return `Error: Invalid timezone "${timezone}".`;
  }
}