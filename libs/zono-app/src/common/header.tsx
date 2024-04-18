import { getDefaultHeaderHeight } from '@react-navigation/elements';
import { ImageBackground, Platform, StatusBar, Text, View } from 'react-native';
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';
import { PNGS } from '../../../../apps/zono-mobile-app/src/assets/pngs/index';
import { SVGS } from '../assets';

interface HeaderProps {
  onPress?: () => void;
  title: string;
  backgroundColor?: string;
  textColor?: string;
  blurryBackground?: string;
}
const ICON_SIZE = 25;
export const Header: React.FC<HeaderProps> = ({
  onPress,
  title,
  backgroundColor,
  textColor,
  blurryBackground = true,
}) => {
  const frame = useSafeAreaFrame();
  const insets = useSafeAreaInsets();

  const headerHeight =
    getDefaultHeaderHeight(frame, false, insets.top) +
    (UltimateConfig.APP === AppName.ZONO_DIGITAL ? 10 : 0);

  return (
    <ImageBackground
      source={blurryBackground ? PNGS.HeaderBackgroundSmall : ''}
      resizeMode="stretch"
    >
      <View
        style={[
          globalStyles.bottomBorderR12,
          globalStyles.flexRowAlCenterJcFlexStart,
          {
            height: headerHeight,
            backgroundColor: blurryBackground
              ? 'transparent'
              : backgroundColor
              ? backgroundColor
              : colors['lightTheme'].header,
            paddingTop: StatusBar.currentHeight,
          },
        ]}
      >
        <TouchableOpacity
          onPress={onPress}
          style={[globalStyles.mH4, globalStyles.pB4]}
        >
          <SVGS.BackIcon />
        </TouchableOpacity>
        <Text
          style={[
            globalStyles.poppinSemiBold18,
            { color: textColor ?? colors['lightTheme'].textFive },
          ]}
        >
          {title}
        </Text>
      </View>
    </ImageBackground>
  );
};
