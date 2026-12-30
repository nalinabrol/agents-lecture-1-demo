// Tool: days_between — counts the exact number of calendar days between two YYYY-MM-DD dates.

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

// Half 1: the menu card the model reads.
export const definition = {
  type: "function",
  function: {
    name: "days_between",
    description:
      "Count the exact number of days between two YYYY-MM-DD calendar dates, handling leap years and month lengths accurately. Always use this tool for date difference questions instead of counting days in your head.",
    parameters: {
      type: "object",
      properties: {
        start: {
          type: "string",
          description: "Start date in YYYY-MM-DD format (e.g. 2024-02-01)",
        },
        end: {
          type: "string",
          description: "End date in YYYY-MM-DD format (e.g. 2024-03-01)",
        },
      },
      required: ["start", "end"],
    },
  },
};

// Parses a strict YYYY-MM-DD string in UTC and rejects rolled-over fake dates like 2026-02-31.
function parseIsoDate(value, label) {
  if (typeof value !== "string" || !ISO_DATE_PATTERN.test(value)) {
    return { error: 'Error: ' + label + ' must be a valid YYYY-MM-DD date string (got "' + value + '").' };
  }

  const date = new Date(value + "T00:00:00Z");
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    return { error: 'Error: ' + label + ' "' + value + '" is not a real calendar date.' };
  }

  return { date };
}

// Half 2: the code our program runs. Always returns a string and never crashes on bad input.
export function run(input) {
  if (!input || typeof input !== "object") {
    return "Error: input must provide start and end dates in YYYY-MM-DD format.";
  }

  const startParsed = parseIsoDate(input.start, "start");
  if (startParsed.error) return startParsed.error;

  const endParsed = parseIsoDate(input.end, "end");
  if (endParsed.error) return endParsed.error;

  const days = Math.round((endParsed.date - startParsed.date) / MS_PER_DAY);
  return JSON.stringify({ start: input.start, end: input.end, days });
}
