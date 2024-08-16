import { Pressable, StyleSheet, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import { SVGS } from '../assets';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';
import { Text } from '../common';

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
          globalStyles.ttHovesDemiBold12,
          globalStyles.mT2,
          {
            color: !isFocused
              ? UltimateConfig.APP_NAME === AppName.PHARMCONNECT
                ? colors['lightTheme'].davysGrey
                : colors['lightTheme'].tabBar.inActive
              : UltimateConfig.APP_NAME === AppName.PHARMCONNECT
              ? colors['lightTheme'].primary
              : colors['lightTheme'].tabBar.active,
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
