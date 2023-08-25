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
import { DetailsItemList } from '../common';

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
    { header: Strings.PTS, value: getFormattedAmount(Number(item?.unitPrice)) },
    { header: Strings.RETURN_QTY, value: item?.quantity.toString() },
    {
      header: Strings.EXPIRY_DATE,
      value: moment(item?.expiryDate).format('DD/MM/YYYY'),
    },
    {
      header: Strings.CATEGORY,
      value: Object.entries(CategoryEnum)
        .find((x) => x[1] === item?.category)[0]
        .replace(/([a-z])([A-Z])/g, '$1 $2'),
      valueColor:
        item?.category === CategoryEnum.Expired
          ? colors['lightTheme'].cherryRed
          : colors['lightTheme'].textSecondary,
    },
    {
      header: Strings.CFA_TYPE,
      value: Object.entries(AllReturnTypes)
        .find((x) => x[1] === item?.returnType)[0]
        .replace(/([a-z])([A-Z])/g, '$1 $2'),
    },
    { header: Strings.INVOICE_NUMBER, value: item?.invoiceNumber || '-' },
  ];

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
      <DetailsItemList
        list={lineDetailsList.slice(0, 3)}
        separator={Strings.DOT_SEPARATOR}
        showAtLast={true}
      />
      <DetailsItemList
        list={lineDetailsList.slice(3, 5)}
        separator={Strings.DOT_SEPARATOR}
        showAtLast={true}
      />
      <DetailsItemList
        list={lineDetailsList.slice(5, 6)}
        separator={Strings.DOT_SEPARATOR}
      />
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
