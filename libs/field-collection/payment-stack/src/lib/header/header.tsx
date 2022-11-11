import {
  BackButton,
  fontConfig,
  colors as DColors,
} from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { getConfigValue, shareFile, Strings } from '@zonofi/zono-money-helpers';
import {
  getFCToken,
  getPaymentRequestId,
  useAppSelector,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import { ActivityIndicator } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface HeaderProps {
  navigation: any;
  iconName?: string;
  iconType?: IconType;
  isChange?: boolean;
  isHeader?: boolean;
  header?: string;
  subHeader?: string;
  changeOnPress?: () => void;
  onPress?: () => void;
  isIcon?: boolean;
  backButton?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  navigation,
  isChange = false,
  isIcon = true,
  isHeader = true,
  header,
  subHeader,
  iconName,
  iconType,
  onPress,
  backButton = true,
}) => {
  const paymentId = useAppSelector(getPaymentRequestId);
  const [loading, setLoading] = useState(false);
  const token = useAppSelector(getFCToken);
  const baseUrl = getConfigValue('REQUEST_BASE_URL');

  const onShare = () => {
    if (token) {
      setLoading(true);
      shareFile(
        paymentId,
        `${baseUrl}invoiceservice/payments/download-receipt?paymentId=${paymentId}`,
        setLoading,
        token
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {backButton && <BackButton marginRight={wp(2)} />}
        {isHeader && (
          <View style={{ width: wp(70) }}>
            {!_.isUndefined(header) && (
              <Text
                style={styles.header}
                ellipsizeMode={'tail'}
                numberOfLines={1}
              >
                {_.startCase(_.camelCase(header))}
              </Text>
            )}
            {!_.isUndefined(subHeader) && (
              <View style={styles.flexRow}>
                <Text style={styles.subHeader}>
                  {_.startCase(_.camelCase(subHeader))}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
      {isIcon && (
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => onShare()}
        >
          {loading ? (
            <ActivityIndicator size={'small'} color={DColors.lightGrey.color} />
          ) : (
            <>
              <Icon
                name={iconName ? iconName : 'share'}
                type={iconType ? iconType : 'entypo'}
                color={colors.white.color}
                size={20}
              />
              <Text style={styles.lightText}>{Strings.SHARE}</Text>
            </>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.chineseBlack.color,
    height: hp(9),
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
    paddingBottom: hp(1),
  },
  flexRow: { flexDirection: 'row' },
  left: { flexDirection: 'row', alignItems: 'center' },
  header: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
  },
  subHeader: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.white.color,
  },
  changeContainer: { flexDirection: 'row', marginLeft: wp(1) },
  changes: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.mediumAquamarine.color,
  },
  iconContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    flexDirection: 'row',
    minWidth: wp(20),
  },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    paddingLeft: wp(1),
  },
});
