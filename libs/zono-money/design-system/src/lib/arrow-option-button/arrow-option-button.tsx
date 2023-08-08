import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../colors/colors';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { fontConfig } from '../fonts/fonts';
import LoadingComponent from '../loading-component/loading-component';
import { LoadingSpinner } from '../loading-spinner/loading-spinner';

/* eslint-disable-next-line */
export interface ArrowOptionButtonProps {
  icon: React.ReactChild;
  heading: string;
  description: string;
  triggerNavigation: () => void;
  isLoading?: boolean;
}

// eslint-disable-next-line no-empty-pattern
export const ArrowOptionButton: React.FC<ArrowOptionButtonProps> = ({
  icon,
  heading,
  description,
  triggerNavigation,
  isLoading = false,
}) => {
  return isLoading ? (
    <View
      style={[
        styles.loader,
        {
          marginVertical: hp(1),
          paddingVertical: hp(2.5),
        },
      ]}
    >
      <LoadingSpinner size={'small'} />
    </View>
  ) : (
    <TouchableOpacity
      style={[
        styles.container,
        {
          marginVertical: hp(1),
          paddingVertical: hp(2.5),
        },
      ]}
      key={Math.random() * 100}
      onPress={() => triggerNavigation()}
    >
      <View style={styles.iconAndText}>
        <View style={styles.iconStyle}>{icon}</View>
        <View>
          <Text style={styles.headingStyle}>{heading}</Text>

          <Text style={styles.descStyle}>{description}</Text>
        </View>
      </View>

      <View style={styles.checkCircle}>
        <Icon
          name="chevron-right-circle"
          type="material-community"
          color={colors.zonoWhite.color}
          size={24}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackgrounds.grey,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  loader: {
    backgroundColor: colors.cardBackgrounds.grey,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyle: {
    justifyContent: 'center',
    width: wp(10),
    alignItems: 'center',
  },
  checkCircle: {
    paddingRight: wp(4),
    justifyContent: 'center',
  },
  headingStyle: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 16,
    color: colors.zonoWhite.color,
  },
  descStyle: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.zonoWhite.opacity80,
  },
  iconAndText: {
    flexDirection: 'row',
  },
});

export default ArrowOptionButton;
