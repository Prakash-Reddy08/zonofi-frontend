import Config from 'react-native-ultimate-config';
import SuccessTick from './success_tick.json';
import PharmLogo from './pharm_logo.json';
import ZotokLogo from './zotok-logo.json';
import { AppName } from '../../types';

export const LOTTIE = {
  SuccessTick: SuccessTick,
  Logo: Config.APP === AppName.PHARMCONNECT ? PharmLogo : ZotokLogo,
};
