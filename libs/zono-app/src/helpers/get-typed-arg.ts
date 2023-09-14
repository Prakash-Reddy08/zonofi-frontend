export function getTypedArg<T>(arg: any): T {
  const typedArg = arg as T;
  return typedArg;
}
