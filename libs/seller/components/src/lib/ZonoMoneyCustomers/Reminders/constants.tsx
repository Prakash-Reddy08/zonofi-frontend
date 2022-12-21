export const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const monthDays = (start, end) =>
  Array.from({ length: end - start + 1 }, (_, i) => i + start);
