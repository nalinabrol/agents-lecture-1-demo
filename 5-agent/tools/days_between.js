export const definition = {
    type: "function",
    function: {
        name: "days_between",
        description:
            "Count the exact number of days between two YYYY-MM-DD dates. Use this whenever asked how many days are between two dates instead of calculating in your head.",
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

function parseDate(str) {
    if (typeof str !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(str)) {
        return null;
    }
    const date = new Date(str + "T00:00:00Z");
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== str) {
        return null;
    }
    return date;
}

export function run(input) {
    const startDate = parseDate(input?.start);
    const endDate = parseDate(input?.end);

    if (!startDate || !endDate) {
        return "Error: start and end must be valid dates in YYYY-MM-DD format.";
    }

    const msPerDay = 24 * 60 * 60 * 1000;
    const days = Math.round((endDate - startDate) / msPerDay);
    return String(days);
}