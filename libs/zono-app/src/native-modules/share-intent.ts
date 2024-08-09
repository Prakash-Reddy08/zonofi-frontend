import { SharedIntent } from '@zonofi/seller-rtk-store';
import { NativeModules } from 'react-native';

type ShareIntentType = {
  getIntent(): Promise<SharedIntent | null>;
};

const { ShareIntent } = NativeModules;

export default ShareIntent as ShareIntentType;
