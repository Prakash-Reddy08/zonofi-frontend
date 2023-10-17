import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Strings } from '../constants';
import moment from 'moment';
import { FetchReturnOrderDetailsResponse } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import {
  FileTypeEnum,
  getFormattedAmount,
  getImportSource,
  getReturnStatus,
  getReturnStyle,
  titleTruncate,
} from '../helpers';
import { Divider } from 'react-native-paper';
import { Tag } from '../common';

interface ReturnDetailsSummaryProps {
  summary?: FetchReturnOrderDetailsResponse;
}

export const ReturnDetailsSummary: React.FC<ReturnDetailsSummaryProps> = ({
  summary,
}) => {
  const importSource = getImportSource(
    summary?.importSource,
    FileTypeEnum.RETURN
  );

  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.mH12,
        globalStyles.pV16,
        globalStyles.mV12,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter, globalStyles.pH12]}>
        <View style={[globalStyles.flex1]}>
          <HeaderWithSub
            header={Strings.ORDER_DATE.replace(
              'X',
              summary?.documentDate
                ? moment(summary?.documentDate).format('DD/MM/YYYY')
                : '-'
            )}
            subPositionEnd={'flex-start'}
            sub={
              summary?.refOrderNumber
                ? summary?.refOrderNumber
                : Strings.NOT_AVAILABLE
            }
            subColor={colors['lightTheme'].crayolaBlue}
            subFontStyle={globalStyles.poppinSemiBold16}
          />
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.RETURN_BY}
            </Text>
            <TouchableOpacity
              style={[globalStyles.flexRowAlCenter, globalStyles.mL4]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {titleTruncate(summary?.createdByName || '-', 17)}
              </Text>
              <Icon
                name="right"
                type="antdesign"
                size={10}
                color={colors['lightTheme'].brandiesBlue}
                style={[globalStyles.mL4]}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={[globalStyles.flex1]}>
          <HeaderWithSub
            header={Strings.ERP_RET_NUM}
            sub={'-'}
            subPositionEnd={'flex-start'}
            subColor={colors['lightTheme'].crayolaBlue}
            subFontStyle={globalStyles.poppinSemiBold16}
          />
          <View style={[globalStyles.flexRowAlCenter, globalStyles.mT4]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.RET_TO_CFA}
            </Text>
            <TouchableOpacity
              style={[globalStyles.flexRowAlCenter, globalStyles.mL4]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold10,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {titleTruncate(summary?.cfaName, 15)}
              </Text>
              <Icon
                name="right"
                type="antdesign"
                size={10}
                color={colors['lightTheme'].brandiesBlue}
                style={[globalStyles.mL4]}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <Divider
        style={[
          globalStyles.divider,
          globalStyles.mT20,
          globalStyles.mB20,
          globalStyles.mH12,
        ]}
      />
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH12]}
      >
        <HeaderWithSub
          header={Strings.SKU_COUNT}
          subPositionEnd={'flex-start'}
          sub={summary?.skucount?.toString() || '-'}
          subFontStyle={globalStyles.poppinMedium16}
        />
        <HeaderWithSub
          header={Strings.RETURN_AMOUNT}
          subPositionEnd={'flex-start'}
          sub={getFormattedAmount(summary?.grossTotal)}
          subFontStyle={globalStyles.poppinMedium16}
        />
        <HeaderWithSub
          header={Strings.RET_TO_CFA}
          subPositionEnd={'flex-start'}
          sub={titleTruncate(summary?.cfaName, 15)}
          subFontStyle={globalStyles.poppinMedium16}
        />
      </View>
      <View
        style={[
          { backgroundColor: colors['lightTheme'].lightGoldernRod },
          globalStyles.pH12,
          globalStyles.pV8,
          globalStyles.flexRow,
          globalStyles.mV8,
        ]}
      >
        <Icon
          type="material-community"
          name="information"
          color={colors['lightTheme'].metallicSunburst}
          size={14}
          style={[globalStyles.mR8, globalStyles.mV4]}
        />
        <View style={[globalStyles.width100, globalStyles.pR12]}>
          <Text
            style={[
              globalStyles.poppinMedium10,
              { color: colors['lightTheme'].metallicSunburst },
            ]}
          >
            {Strings.RETURN_DISCLAIMER}
          </Text>
        </View>
      </View>
      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.pH12,
          globalStyles.pT8,
        ]}
      >
        <Tag
          backgroundColor={importSource.backgroundColor}
          textColor={importSource.color}
          text={importSource.text}
          font={globalStyles.sfProMedium14}
          containerStyle={[globalStyles.pV2, globalStyles.borderRd3]}
        />
        <View style={[globalStyles.mL4]} />
        <Tag
          backgroundColor={getReturnStyle(summary?.status).backgroundColor}
          textColor={getReturnStyle(summary?.status).text}
          text={Strings.STATUS_X.replace('X', getReturnStatus(summary?.status))}
          font={globalStyles.sfProMedium14}
          containerStyle={[globalStyles.pV2, globalStyles.borderRd3]}
        />
      </View>
    </View>
  );
};
