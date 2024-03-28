import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, globalStyles, fonts } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import { SVGS } from '../assets';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

interface MoreOptionsTabBarItemProps {
  onPress?: () => void;
  label: string;
  isFocused: boolean;
}

export const MoreOptionsTabBarItem: React.FC<MoreOptionsTabBarItemProps> = ({
  onPress,
  label,
  isFocused,
}) => {
  const isPharmConnect = UltimateConfig.APP === AppName.PHARMCONNECT;

  return (
    <Pressable
      onPress={onPress}
      style={[
        globalStyles.flexColumnAlCenter,
        globalStyles.flex1,
        { marginTop: -27 },
      ]}
    >
      <View
        style={[
          {
            backgroundColor: colors['lightTheme'].secondary,
          },
          globalStyles.alignItemsCenter,
          globalStyles.justifyContentCenter,
          styles.container,
        ]}
      >
        <LinearGradient
          colors={Object.values(colors['lightTheme'].moreOptionsButtonColors)}
          start={{ x: 0.25, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.innerContainer,
            globalStyles.alignItemsCenter,
            globalStyles.justifyContentCenter,
          ]}
        >
          {isPharmConnect ? (
            <SVGS.MoreOptions />
          ) : isFocused ? (
            <SVGS.Cross />
          ) : (
            <SVGS.PlusIcon />
          )}
        </LinearGradient>
      </View>
      <Text
        style={[
          globalStyles.poppinMedium10,
          !isPharmConnect && {
            ...fonts.ttHovesDemiBold,
            fontSize: 12,
          },
          globalStyles.mT2,
          {
            color: isFocused
              ? isPharmConnect
                ? colors['lightTheme'].primary
                : colors['lightTheme'].black
              : isPharmConnect
              ? colors['lightTheme'].davysGrey
              : colors['lightTheme'].grey50Opacity,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    width: 60,
    borderRadius: 30,
  },
  innerContainer: {
    height: 50,
    width: 50,
    borderRadius: 25,
  },
});
