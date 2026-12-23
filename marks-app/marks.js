// Returns the average of a list of marks.
export function average(marks) {
  let total = 0;
  for (let i = 1; i < marks.length; i++) {
    total = total + marks[i];
  }
  return total / marks.length;
}
