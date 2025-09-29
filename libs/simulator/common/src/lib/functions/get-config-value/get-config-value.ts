export function getConfigValue(key: string) {
  return process.env[`NX_${key}`] || '';
}
