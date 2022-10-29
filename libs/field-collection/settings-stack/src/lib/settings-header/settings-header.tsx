import {
  fontConfig,
  colors as DColors,
} from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { getConfigValue, shareFile, Strings, useAppSelector } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  getFCToken,
  getSelectedCustomerInfo,
  getTeamMember,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { ActivityIndicator } from 'react-native-paper';

/* eslint-disable-next-line */
export interface SettingsHeaderProps {
  header?: string;
  subHeader?: string;
  navigation: any;
  iconName: string;
  iconType: IconType;
  isChange?: boolean;
  changeOnPress?: () => void;
  onPress?: () => void;
  onBackPress?: () => void;
  isIcon?: boolean;
}

export const SettingsHeader: React.FC<SettingsHeaderProps> = ({
  navigation,
  isChange = false,
  isIcon = true,
  iconName,
  iconType,
  onPress,
  onBackPress,
  header,
  subHeader,
  changeOnPress,
}) => {
  const teamMember = useAppSelector(getTeamMember);
  const customerInfo = useAppSelector(getSelectedCustomerInfo);
  const [financialYearDates, setFinancialYearDates] = useState({
    thisFiscalStart: '',
    thisFiscalEnd: '',
  });

  const getCurrentFinancialYearDates = () => {
    let thisFiscalStart: string, thisFiscalEnd: string;
    if (moment().quarter() >= 2) {
      thisFiscalStart = moment()
        .month('April')
        .startOf('month')
        .format('YYYY-MM-DD');
      thisFiscalEnd = moment()
        .add(1, 'year')
        .month('March')
        .endOf('month')
        .format('YYYY-MM-DD');
    } else {
      thisFiscalStart = moment()
        .subtract(1, 'year')
        .month('April')
        .startOf('month')
        .format('YYYY-MM-DD');
      thisFiscalEnd = moment()
        .month('March')
        .endOf('month')
        .format('YYYY-MM-DD');
    }
    return {
      thisFiscalStart,
      thisFiscalEnd,
    };
  };

  useEffect(() => {
    setFinancialYearDates(getCurrentFinancialYearDates());
  }, []);

  const [loading, setLoading] = useState(false);
  const token = useAppSelector(getFCToken);
  const baseUrl = getConfigValue('REQUEST_BASE_URL');


  const onShare = () => {
    if(token){
      setLoading(true);
      shareFile(
        `${customerInfo?.companyName?.trim()}_ledger`,
        `${baseUrl}invoiceservice/partyaccountbook/list/download?sellerWorkspaceId=${teamMember?.senderWorkspace?.id}&inviteId=${customerInfo?.inviteId}&startDate=${financialYearDates?.thisFiscalStart}&endDate=${financialYearDates?.thisFiscalEnd}`,
        setLoading,
        token
      );
    }
  
  };

  const onBackButtonPress = () => {
    if (_.isUndefined(onBackPress)) {
      if (navigation.canGoBack) {
        navigation.goBack();
      }
    } else {
      onBackPress();
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <TouchableOpacity
          style={styles.buttonStyle}
          onPress={onBackButtonPress}
        >
          <Icon
            name="chevron-left"
            type="entypo"
            color={colors.white.color}
            size={25}
          />
        </TouchableOpacity>
        <View>
          {!_.isUndefined(header) && (
            <Text ellipsizeMode="tail" numberOfLines={1} style={styles.header}>
              {_.startCase(_.camelCase(header))}
            </Text>
          )}
          {!_.isUndefined(subHeader) && (
            <View style={styles.flexRow}>
              <Text style={styles.subHeader}>
                {_.startCase(_.camelCase(subHeader))}
              </Text>

              {isChange && (
                <TouchableOpacity
                  onPress={changeOnPress}
                  style={styles.changeContainer}
                >
                  <Text style={styles.changes}>{Strings.CHANGES}</Text>
                  <Icon
                    name={'arrow-circle-right'}
                    type={'font-awesome5'}
                    color={colors.mediumAquamarine.color}
                    size={12}
                  />
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </View>
      {isIcon && (
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => onShare()}
        >
          {loading ? (
            <ActivityIndicator size={'small'} color={DColors.lightGrey.color} />
          ) : (
            <Icon
              name={iconName}
              type={iconType}
              color={colors.white.color}
              size={18}
            />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.chineseBlack.color,
    height: hp(10),
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
    paddingBottom: hp(1),
  },
  flexRow: { flexDirection: 'row' },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  header: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
    width: wp(60),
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
  },
  buttonStyle: {
    backgroundColor: DColors.zonoBlack.color,
    borderColor: DColors.backButtonBorder.color,
    borderStyle: 'solid',
    borderWidth: 0.5,
    height: 30,
    width: 30,
    borderRadius: 30 / 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(2),
  },
});
