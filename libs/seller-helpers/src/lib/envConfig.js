import { Platform } from 'react-native';
import appConfig from 'react-native-config';

let config = {};
if (Platform.OS === 'web') {
  config = process.env;
} else {
  config = appConfig;
}

const getConfigValue = (key) => {
  return config[`REACT_APP_${key}`];
};

export const envConfig = {
  getConfigValue,
};
