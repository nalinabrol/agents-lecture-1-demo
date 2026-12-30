// Returns the current date and time for a given IANA timezone.

const DEFAULT_TIMEZONE = "Asia/Kolkata";

// Half 1: the menu card. This is the only part the model sees,
// so say clearly WHAT the tool does and WHEN to use it.
export const definition = {
  type: "function",
  function: {
    name: "get_current_time",
    description:
      "Get the current date and time, optionally for a specific IANA timezone (defaults to Asia/Kolkata). Use this whenever the user asks what time or date it is right now, since you do not know the current time.",
    parameters: {
      type: "object",
      properties: {
        timezone: {
          type: "string",
          description:
            'Optional IANA timezone name, e.g. "Asia/Kolkata", "America/New_York", "Europe/London", or "UTC". Defaults to "Asia/Kolkata".',
        },
      },
      required: [],
    },
  },
};

// Half 2: the code our program runs. It always gives back a string.
export function run(input = {}) {
  const rawTimezone = input?.timezone;

  if (rawTimezone !== undefined && rawTimezone !== null && typeof rawTimezone !== "string") {
    return 'Error: timezone must be a string, e.g. "Asia/Kolkata" or "America/New_York".';
  }

  const timeZone = rawTimezone && rawTimezone.trim() !== ""
    ? rawTimezone.trim()
    : DEFAULT_TIMEZONE;

  try {
    const formatted = new Date().toLocaleString("en-IN", {
      timeZone,
      timeZoneName: "short",
    });
    return `Current date and time in ${timeZone}: ${formatted}`;
  } catch {
    return `Error: "${timeZone}" is not a valid timezone. Use an IANA timezone like "Asia/Kolkata", "America/New_York", "Europe/London", or "UTC".`;
  }
}
