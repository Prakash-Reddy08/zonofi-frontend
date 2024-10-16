import Config from 'react-native-config';

export function getConfigValue(key: string) {
  return process.env[`NX_${key}`] || Config[`NX_${key}`] || '';
}
