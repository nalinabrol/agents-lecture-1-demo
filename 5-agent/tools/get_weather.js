export const definition = {
  type: "function",
  function: {
    name: "get_weather",
    description: "Get the current temperature, conditions, and humidity for a city.",
    parameters: {
      type: "object",
      properties: {
        city: { type: "string" }
      },
      required: ["city"],
    },
  },
};
export async function run(input) {
  const key = process.env.WEATHER_API_KEY;
  if (!key) return "Error: WEATHER_API_KEY is missing.";
  const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(input.city)}&appid=${key}&units=metric`);
  if (!res.ok) return "Error: city not found or API error.";
  const data = await res.json();
  return `Weather in ${input.city}: ${data.main.temp}°C, ${data.weather[0].description}, humidity ${data.main.humidity}%`;
}
