import { NativeModules } from 'react-native';

type ShareIntentType = {
  getIntent(): Promise<string | null>;
};

const { ShareIntent } = NativeModules;

export default ShareIntent as ShareIntentType;
