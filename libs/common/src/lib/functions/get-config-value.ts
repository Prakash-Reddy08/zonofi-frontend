import Config from 'react-native-ultimate-config';

export function getConfigValue(key: string) {
  return process.env[`NX_${key}`] || Config[`NX_${key}`] || '';
}
