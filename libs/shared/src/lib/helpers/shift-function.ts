export const shift =
  (lookupObject: Record<string, any>, defaultCase = '_default') =>
  (expression: string) =>
    (lookupObject[expression] || lookupObject[defaultCase])();
