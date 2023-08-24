import { ReturnOrderLine } from '@zonofi/seller-rtk-store';
import React from 'react';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import {
  AllReturnTypes,
  CategoryEnum,
  ReturnOrderLineStatusEnum,
} from '../types';
import { SVGS } from '../assets';
import moment from 'moment';
import { getFormattedAmount } from '../helpers';
import _ from 'lodash';
import { Divider } from 'react-native-paper';

interface ReturnBatchItemProps {
  item?: ReturnOrderLine;
}

export const ReturnBatchItem: React.FC<ReturnBatchItemProps> = ({ item }) => {
  const batchDetailsList = [
    {
      text: item?.sku,
      style: {
        color: colors['lightTheme'].textSecondary,
        ...globalStyles.poppinMedium10,
      },
    },
    {
      text: item?.batchNumber,
      style: {
        color: colors['lightTheme'].textPrimary,
        ...globalStyles.poppinSemiBold10,
      },
    },
    {
      text: Object.entries(ReturnOrderLineStatusEnum).find(
        (x) => x[1] === item?.status
      )[0],
      icon:
        item?.status === ReturnOrderLineStatusEnum.Accepted ? (
          <SVGS.AcceptTick />
        ) : (
          <SVGS.RejectCross />
        ),
      style: {
        color:
          item?.status === ReturnOrderLineStatusEnum.Accepted
            ? colors['lightTheme'].cashyGreen
            : colors['lightTheme'].cherryRed,
        ...globalStyles.poppinSemiBold10,
      },
    },
  ];
  const lineDetailsList = [
    { key: Strings.PTS, value: getFormattedAmount(Number(item?.unitPrice)) },
    { key: Strings.RETURN_QTY, value: item?.quantity },
    {
      key: Strings.EXPIRY_DATE,
      value: moment(item?.expiryDate).format('DD/MM/YYYY'),
    },
    {
      key: Strings.CATEGORY,
      value: Object.entries(CategoryEnum)
        .find((x) => x[1] === item?.category)[0]
        .replace(/([a-z])([A-Z])/g, '$1 $2'),
    },
    {
      key: Strings.CFA_TYPE,
      value: Object.entries(AllReturnTypes)
        .find((x) => x[1] === item?.returnType)[0]
        .replace(/([a-z])([A-Z])/g, '$1 $2'),
    },
    { key: Strings.INVOICE_NUMBER, value: item?.invoiceNumber || '-' },
  ];

  const getLineDetails = (
    list: { key: string; value: string | number }[],
    isLast: boolean
  ) => {
    return (
      <View style={[globalStyles.flexRowAlCenter, globalStyles.width100]}>
        {list.map((x, i) => (
          <>
            <Text
              style={[
                globalStyles.poppinMedium10,
                globalStyles.pR4,
                {
                  color: colors['lightTheme'].textPrimary,
                },
              ]}
            >
              {x.key}
            </Text>
            <Text
              style={[
                globalStyles.poppinSemiBold10,
                {
                  color:
                    x.key === Strings.CATEGORY &&
                    item?.category === CategoryEnum.Expired
                      ? colors['lightTheme'].cherryRed
                      : colors['lightTheme'].textSecondary,
                },
              ]}
            >
              {x.value}
            </Text>
            {!isLast && (
              <Text
                style={[
                  globalStyles.poppinBold10,
                  globalStyles.pH8,
                  {
                    color: colors['lightTheme'].textPrimary,
                  },
                ]}
              >
                {Strings.DOT_SEPARATOR}
              </Text>
            )}
          </>
        ))}
      </View>
    );
  };

  return (
    <View style={[globalStyles.pV16]}>
      <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
        {batchDetailsList.map((x, i) => (
          <>
            {x.icon}
            <Text style={x.style}>{x.text}</Text>
            {i !== batchDetailsList.length - 1 && (
              <Text
                style={[
                  globalStyles.poppinMedium10,
                  globalStyles.pH7,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {Strings.LINE_SEPARATOR}
              </Text>
            )}
          </>
        ))}
      </View>
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          globalStyles.mV5,
          { color: colors['lightTheme'].crayolaBlue },
        ]}
      >
        {item?.productVariant?.name}
      </Text>
      {getLineDetails(lineDetailsList.slice(0, 3), false)}
      {getLineDetails(lineDetailsList.slice(3, 5), false)}
      {getLineDetails(lineDetailsList.slice(5, 6), true)}
      {!_.isEmpty(item?.remarks) && (
        <View
          style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.mT12]}
        >
          <SVGS.Comment />
          <Text
            style={[
              globalStyles.poppinSemiBold10,
              globalStyles.mL4,
              { color: colors['lightTheme'].burntUmber },
            ]}
          >
            {Strings.CFA_COMMENT}
          </Text>
          <Text
            style={[
              globalStyles.poppinMedium10,
              { color: colors['lightTheme'].burntUmber },
            ]}
          >
            {item?.remarks[0]?.comment}
          </Text>
        </View>
      )}
      <Divider style={[globalStyles.divider]} />
    </View>
  );
};
