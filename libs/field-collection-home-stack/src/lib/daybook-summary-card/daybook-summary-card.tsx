import { fontConfig } from '@zonofi/design-system';
import {
  Button,
  colors,
  ExpandableCard,
  RoundedGradientIcon,
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import {
  DayBookSummaryCardType,
  PaymentMedium,
  ShimmerTextRefObject,
  Strings,
  SummaryCardType,
} from '@zonofi/helpers';
import { array } from 'prop-types';
import React from 'react';

import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import Icon from 'react-native-easy-icon';
import getIconType from 'react-native-easy-icon/src/getIconType';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { TouchableOpacity } from 'react-native-gesture-handler';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ItemSummaryCard } from '../item-summary-card/item-summary-card';

/* eslint-disable-next-line */
export interface DayBookSummaryCardProps {
  type: 'collection' | 'check-ins' | 'Total Pending Invoice';
//   list:{
//       amount:number,
//       headerText:string
//   }[];
  amount: number;
  isLoading?: boolean;
  onPress?: () => void;
  headerText:string;
}
export const DayBookSummaryCard: React.FC<DayBookSummaryCardProps> = ({
  type,
  amount,
  onPress,
  isLoading = false,
  headerText,
//   icon
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const getIcon = (status: string):{iconType:IconType,iconName:string} => {
    switch (status) {
      case DayBookSummaryCardType.COLLECTION:
        return{
            iconType : 'font-awesome5',
            iconName : 'coins'
        };
      case DayBookSummaryCardType.CHECKINS:
          return{
            iconType :'font-awesome5',
            iconName :'store'
          };

      default:
          return{
            iconType : 'font-awesome',
            iconName : 'copy'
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
//   const array: JSX.Element[] = [];
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={{ flexDirection: 'column' }}>
        <View style={styles.alignmentStyle}>
          <RoundedGradientIcon
            colors={Object.values(colors.mintTealBlueLinearGradient)}
            iconDetails={{
              iconColor: colors.white.color,
              iconName: getIcon(type).iconName,
              iconSize: 20,
              iconType: getIcon(type).iconType,
            }}
          />
          <View style={styles.subAlignmentstyle}>
            <Text style={styles.header}>{headerText}</Text>
            <ShimmerText
              textStyle={styles.subheader}
              text={Strings.AMOUNT_RUPPES.replace('X', amount)}
              ref={ref1}
              width={wp(30)}
              shimmerStyle={styles.shimmerStyle}
            />
          </View>
          <View style={styles.iconStyle}>
          <Icon type="feather" name="arrow-right-circle" color="#FFFFFF" size={38}/>
          </View>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Button
            variant={'plain'}
            Icon={<Icon type="feather" name="download" color="#FFFFFF" size={14}/>}
            text={'DownLoad'}
            style={styles.buttonStyle}
            textStyle={styles.buttonTextStyle}
          ></Button>
          <Button
            variant={'plain'}
            Icon={<Icon type="evilicon" name="share-google" color="#FFFFFF" size={18}/>}
            text={'Share'}
            style={styles.buttonStyle}
            textStyle={styles.buttonTextStyle}
          ></Button>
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
    paddingLeft: wp(3),
  },
  amountContainer: { flexDirection: 'row', marginTop: hp(1.5) },
  subheader: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 28,
    color: colors.white.color,
    paddingLeft: wp(3),
  },
  shimmerStyle: { height: hp(4), marginLeft: wp(3) },
  alignmentStyle: { flexDirection: 'row' },
  subAlignmentstyle: { flexDirection: 'column' },
  buttonStyle: {
    backgroundColor: colors.arsenic.color,
    paddingVertical: 10,
    borderRadius: 6,
    width:wp(40),
    marginLeft:wp(3),
    marginTop:hp(2),
    marginBottom:hp(1)
  },
  buttonTextStyle: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    textAlign: 'center',
    paddingLeft:3
  },
  iconStyle:{
    paddingLeft:wp(35),paddingRight:wp(3)
  }
});
