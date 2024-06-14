export function hasValue(obj: any) {
  return (
    !!obj && Object.values(obj).some((value) => value != null && value !== '')
  );
}
