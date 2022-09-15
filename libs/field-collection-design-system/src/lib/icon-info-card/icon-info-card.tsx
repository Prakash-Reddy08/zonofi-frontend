import { fontConfig } from '@zonofi/design-system';
import { ShimmerTextRefObject } from '@zonofi/helpers';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../colors/colors';
import { ShimmerText } from '../shimmer-text/shimmer-text';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { GradientBorderCard } from '../gradient-border-card/gradient-border-card';

/* eslint-disable-next-line */
export interface IconInfoCardProps {
  header: string;
  headerColor?: string;
  subheader: string;
  subHeaderColor?: string;
  iconName: string;
  iconType: IconType;
  iconColor?: string;
  containerStyle?: StyleProp<ViewStyle>;
  iconContainerStyle?: StyleProp<ViewStyle>;
  isLoading?: boolean;
  disabled?: boolean;
  isSelected?: boolean;
  onPress?: () => void;
}

export const IconInfoCard: React.FC<IconInfoCardProps> = ({
  header,
  subHeaderColor = colors.white.color,
  iconName,
  iconType,
  subheader,
  headerColor = colors.white.color,
  iconColor = colors.white.color,
  containerStyle,
  iconContainerStyle,
  isLoading = false,
  disabled = true,
  isSelected = false,
  onPress,
}) => {
  const ref = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    if (!isLoading) {
      ref.current?.show();
    } else {
      ref.current?.hide();
    }
  }, [isLoading]);
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled}>
      <GradientBorderCard
        outerCardStyle={styles.container}
        innerCardStyle={[styles.container, containerStyle]}
        firstColor={colors.redVioletLinearGradient.firstColor}
        secondColor={colors.redVioletLinearGradient.secondColor}
        borderRadius={10}
        borderWidth={isSelected ? 1.5 : 0}
      >
        <View style={styles.header}>
          <ShimmerText
            text={header}
            textStyle={[{ color: headerColor }, styles.text]}
            ref={ref}
            width={wp(17)}
          />
          <Text
            style={[
              {
                color: subHeaderColor,
              },
              styles.subheader,
            ]}
          >
            {subheader}
          </Text>
        </View>
        <View style={[styles.iconContainer, iconContainerStyle]}>
          <Icon
            name={iconName}
            type={iconType}
            color={iconColor}
            size={30}
            style={styles.icon}
          />
        </View>
      </GradientBorderCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  header: { flexDirection: 'column', marginTop: hp(6) },
  subheader: { ...fontConfig.default.circularStdMedium, fontSize: 14 },
  iconContainer: {
    height: hp(7),
    width: hp(7),
    backgroundColor: colors.darkJungleBlack.color,
    borderRadius: hp(7) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    right: 10,
    top: 10,
  },
  icon: { marginRight: -2 },
  text: { ...fontConfig.default.circularStdBold, fontSize: 22 },
});
