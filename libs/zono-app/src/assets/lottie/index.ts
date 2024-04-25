import Config from 'react-native-ultimate-config';
import SuccessTick from './success_tick.json';
import PharmLogo from './pharm_logo.json';
import ZonoLogo from './zono_logo.json';
import ZonoLogoFadingAnimation from './zono_logo_fading_animation.json';
import { AppName } from '../../types';

export const LOTTIE = {
  SuccessTick: SuccessTick,
  Logo:
    Config.APP === AppName.PHARMCONNECT ? PharmLogo : ZonoLogoFadingAnimation,
};
