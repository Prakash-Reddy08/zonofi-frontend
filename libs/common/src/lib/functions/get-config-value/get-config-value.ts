export function getConfigValue(key: string) {
  // @ts-ignore
  return ENV_OBJECT[`NX_${key}`] || '';
}
