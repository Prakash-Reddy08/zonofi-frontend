import { envConfig } from '@zonofi/seller-helpers';

export default {
  apiKey: envConfig.getConfigValue('WEB_API_KEY'),
  projectId: envConfig.getConfigValue('PROJECT_ID'),
  appId: envConfig.getConfigValue('WEB_APP_ID'),
  messagingSenderId: envConfig.getConfigValue('WEB_MESSAGING_SENDER_ID'),
};
