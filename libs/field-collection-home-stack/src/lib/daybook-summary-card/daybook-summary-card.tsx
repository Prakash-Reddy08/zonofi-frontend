import { fontConfig } from '@zonofi/design-system';
import {
  Button,
  colors,
  RoundedGradientIcon,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import {
  DayBookSummaryCardType,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Divider } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface DayBookSummaryCardProps {
  type: 'collection' | 'check-ins' | 'Total Pending Invoice';
  amount: number;
  isLoading?: boolean;
  onPress?: () => void;
  headerText: string;
}
export const DayBookSummaryCard: React.FC<DayBookSummaryCardProps> = ({
  type,
  amount,
  onPress,
  isLoading = false,
  headerText,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const getIcon = (
    status: string
  ): { iconType: IconType; iconName: string } => {
    switch (status) {
      case DayBookSummaryCardType.COLLECTION:
        return {
          iconType: 'font-awesome5',
          iconName: 'coins',
        };
      case DayBookSummaryCardType.CHECKINS:
        return {
          iconType: 'font-awesome5',
          iconName: 'store',
        };

      default:
        return {
          iconType: 'font-awesome',
          iconName: 'copy',
        };
    }
  };

  React.useEffect(() => {
    if (isLoading) {
      ref1.current?.hide();
    } else {
      setTimeout(() => {
        ref1.current?.show();
      }, 500);
    }
  }, [isLoading]);
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.totalViewStyle}>
        <View style={styles.alignmentStyle}>
          <View style={styles.subAlignmentstyle}>
            <RoundedGradientIcon
              colors={Object.values(colors.mintTealBlueLinearGradient)}
              iconDetails={{
                iconColor: colors.white.color,
                iconName: getIcon(type).iconName,
                iconSize: 20,
                iconType: getIcon(type).iconType,
              }}
            />
            <View style={styles.alignStyle}>
              <Text style={styles.header}>{headerText}</Text>
              <ShimmerText
                textStyle={styles.subheader}
                text={Strings.AMOUNT_RUPPES.replace('X', amount)}
                ref={ref1}
                width={wp(30)}
                shimmerStyle={styles.shimmerStyle}
              />
            </View>
          </View>
          <View style={styles.viewStyle}>
            <Button
              variant={'plain'}
              Icon={
                <Icon
                  type="feather"
                  name="download"
                  color="#FFFFFF"
                  size={14}
                />
              }
              text={''}
              style={styles.buttonStyle}
              textStyle={styles.buttonTextStyle}
            />
            <Button
              variant={'plain'}
              Icon={
                <Icon
                  type="evilicon"
                  name="share-google"
                  color="#FFFFFF"
                  size={18}
                />
              }
              text={''}
              style={styles.buttonStyle}
              textStyle={styles.buttonTextStyle}
            />
          </View>
        </View>
        <View style={styles.dividerViewStyle}>
          <Divider style={styles.dividerStyle} />
        </View>
        <View style={styles.textViewStyle}>
          <Text style={styles.textStyle}>{Strings.VIEW_DETAILS}</Text>
          <View style={styles.iconViewStyle}>
            <Icon
              type="evilicon"
              name="arrow-right"
              color="#64E6BA"
              size={18}
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(4),
    borderRadius: 10,
    marginVertical: hp(0.7),
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  header: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 18,
    color: colors.white.color,
  },
  subheader: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 28,
    color: colors.white.color,
  },
  shimmerStyle: { height: hp(4), marginLeft: wp(3) },
  alignmentStyle: { flexDirection: 'row', justifyContent: 'space-between' },
  subAlignmentstyle: { flexDirection: 'row' },
  buttonStyle: {
    backgroundColor: colors.arsenic.color,
    paddingVertical: 10,
    borderRadius: 6,
    width: wp(10),
    marginLeft: wp(3),
    marginTop: hp(1),
  },
  buttonTextStyle: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    textAlign: 'center',
    paddingLeft: 3,
  },
  viewStyle: {
    flexDirection: 'row',
  },
  totalViewStyle: { flexDirection: 'column' },
  textStyle: { textAlign: 'center', color: colors.mediumAquamarine.color },
  alignStyle: { paddingLeft: wp(3) },
  dividerStyle: {
    backgroundColor: colors.arsenic.color,
    height: 1.5,
    width: wp(86),
  },
  dividerViewStyle: { marginVertical: hp(2) },
  textViewStyle: { flexDirection: 'row', justifyContent: 'center' },
  iconViewStyle: { paddingTop: hp(0.5), paddingLeft: wp(1) },
});
