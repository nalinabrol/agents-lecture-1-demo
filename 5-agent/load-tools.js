// THE LIST OF TOOLS the agent can use.
//
// Every tool file exports two things (the same two halves as list_files in demo 4):
//   definition -> the menu card the model reads
//   run(input) -> the function OUR code runs
//
// Made a new tool file in tools/? Import it here, and add it to the list.

import * as calculator from "./tools/calculator.js";
import * as get_current_time from "./tools/get_current_time.js";
import * as roll_dice from "./tools/roll_dice.js";
import * as unit_converter from "./tools/unit_converter.js";
import * as text_stats from "./tools/text_stats.js";
import * as get_weather from "./tools/get_weather.js";
import * as get_joke from "./tools/get_joke.js";

export const tools = [
  calculator,
  get_current_time,
  roll_dice,
  unit_converter,
  text_stats,
  get_weather,
  get_joke,
];
