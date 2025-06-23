export function enumToList<T extends Record<string, string>>(e: T) {
  return Object.values(e).map((v) => ({
    label: v,
    value: v,
  }));
}
