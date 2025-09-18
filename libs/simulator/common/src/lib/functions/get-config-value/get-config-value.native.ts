import Config from 'react-native-ultimate-config';

export function getConfigValue(key: string) {
  return Config[`NX_${key}`] || Config[key] || '';
}
