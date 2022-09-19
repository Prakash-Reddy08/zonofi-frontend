import { fontConfig } from '@zonofi/design-system';
import {
  colors,
  RoundedGradientIcon,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import {
  DayBookSummaryCardType,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/helpers';
import React, { forwardRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { ActivityIndicator, Divider } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface DayBookSummaryCardProps {
  type: 'collection' | 'check-ins' | 'pending-invoice';
  amount: number;
  isLoading?: boolean;
  onPress?: () => void;
  header: string;
  onDownload?: () => void;
  onShare?: () => void;
  loadingDownload?: boolean;
  loadingShare?: boolean;
}
export const DayBookSummaryCard: React.FC<DayBookSummaryCardProps> = forwardRef(({
  type,
  amount,
  onPress,
  isLoading = false,
  header,
  onDownload,
  onShare,
  loadingDownload = false,
  loadingShare = false,
}) => {
  const collectionRef = React.useRef<ShimmerTextRefObject>(null);
  const pendingInvoicesRef = React.useRef<ShimmerTextRefObject>(null);
  const checkInsRef = React.useRef<ShimmerTextRefObject>(null);
  
const getRef = (type: string ) => {
  switch (type) {
    case DayBookSummaryCardType.COLLECTION:
      return collectionRef
    case DayBookSummaryCardType.PENDINGINVOICE:
      return pendingInvoicesRef
    case DayBookSummaryCardType.CHECKINS:
      return checkInsRef
    default:
      return null;
  }
  }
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
          iconType: 'material',
          iconName: 'storefront',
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
      collectionRef.current?.hide();
      checkInsRef.current?.hide();
      pendingInvoicesRef.current?.hide();
    } else {
      collectionRef.current?.show();
      checkInsRef.current?.show();
      pendingInvoicesRef.current?.show();
    }
  }, [isLoading]);
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <View style={styles.flexRow}>
          <RoundedGradientIcon
            colors={Object.values(colors.mintTealBlueLinearGradient)}
            iconDetails={{
              iconColor: colors.white.color,
              iconName: getIcon(type).iconName,
              iconSize: 20,
              iconType: getIcon(type).iconType,
            }}
          />
          <View style={styles.amountContainer}>
            <Text style={styles.header}>{header}</Text>
            <ShimmerText
              textStyle={styles.subheader}
              text={Strings.AMOUNT_RUPPES.replace('X', amount || 0)}
              ref={getRef(type)}
              width={wp(30)}
              shimmerStyle={styles.shimmerStyle}
            />
          </View>
        </View>
        {amount > 0 && (
          <View style={styles.iconButtonRow}>
            <TouchableOpacity style={styles.iconButton} onPress={onDownload}>
              {loadingDownload ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors.manatee.colors}
                />
              ) : (
                <Icon
                  type="feather"
                  name="download"
                  color="#FFFFFF"
                  size={16}
                />
              )}
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={onShare}>
              {loadingShare ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors.manatee.colors}
                />
              ) : (
                <Icon
                  type="evilicon"
                  name="share-google"
                  color="#FFFFFF"
                  size={20}
                />
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>
      <Divider style={styles.divider} />
      <TouchableOpacity style={styles.flexRowCenter} onPress={onPress}>
        {amount > 0 && (
          <>
            <Text style={styles.regular14}>{Strings.VIEW_DETAILS}</Text>
            <View>
              <Icon
                type="font-awesome"
                name="arrow-circle-right"
                color="#64E6BA"
                size={15}
                style={styles.icon}
              />
            </View>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    paddingVertical: hp(2),
    paddingHorizontal: wp(4),
    borderRadius: 10,
    marginVertical: hp(0.7),
    flexDirection: 'column',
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
  topContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  flexRow: { flexDirection: 'row' },
  flexColumn: { flexDirection: 'column' },
  regular14: {
    color: colors.mediumAquamarine.color,
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
  },
  amountContainer: { paddingLeft: wp(3), paddingTop: hp(1) },
  divider: {
    backgroundColor: colors.arsenic.color,
    height: 1.5,
    marginVertical: hp(2),
  },

  flexRowCenter: { flexDirection: 'row', justifyContent: 'center' },
  icon: { paddingTop: hp(0.2), paddingLeft: wp(2) },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.arsenic.color,
    borderRadius: 6,
    height: hp(5),
    width: wp(10),
  },
  buttonMargin: { marginHorizontal: wp(2) },
  iconButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(1),
    width: wp(22),
  },
});
