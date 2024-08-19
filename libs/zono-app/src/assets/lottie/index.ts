import Config from 'react-native-ultimate-config';
import SuccessTick from './success_tick.json';
import PharmLogo from './pharm_logo.json';
import ZotokLogo from './zotok-logo.json';
import SuccessTickCircle from './success_tick_circle.json';
import ErrorCircle from './error_circle.json';
import LoadingCircle from './loading.json';
import { AppName } from '../../types';

export const LOTTIE = {
  SuccessTick: SuccessTick,
  Logo: Config.APP === AppName.PHARMCONNECT ? PharmLogo : ZotokLogo,
  SuccessTickCircle,
  ErrorCircle,
  LoadingCircle,
};
