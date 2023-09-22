import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import { SVGS } from '../assets';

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
  return (
    <Pressable
      onPress={onPress}
      style={[globalStyles.flexColumnAlCenter, { marginTop: -27 }]}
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
          colors={[
            colors['lightTheme'].crayolaBlue,
            colors['lightTheme'].white,
          ]}
          start={{ x: 0.25, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.innerContainer,
            globalStyles.alignItemsCenter,
            globalStyles.justifyContentCenter,
          ]}
        >
          <SVGS.MoreOptions />
        </LinearGradient>
      </View>
      <Text
        style={[
          globalStyles.poppinMedium10,
          globalStyles.mT2,
          {
            color: isFocused
              ? colors['lightTheme'].textTertiary
              : colors['lightTheme'].grey75Opacity,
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
