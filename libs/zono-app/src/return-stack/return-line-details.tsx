import React from 'react';
import { DetailsItemList } from '../common';
import { Strings } from '../constants';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';
import UltimateConfig from 'react-native-ultimate-config';
import { AllReturnTypes, AppName, CategoryEnum } from '../types';
import { colors } from '../styles';
import _ from 'lodash';

interface ReturnLineDetailsProps {
  isMapped?: boolean;
  pts?: number;
  quantity?: number;
  expiryDate?: string;
  category?: string;
  returnType?: string;
  invoiceNumber?: string;
}

export const ReturnLineDetails: React.FC<ReturnLineDetailsProps> = ({
  isMapped,
  pts,
  quantity,
  expiryDate,
  category,
  returnType,
  invoiceNumber,
}) => {
  const detailsLine1 = [
    {
      header:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? Strings.PTS
          : Strings.PRICE,
      value: getFormattedAmount(isMapped ? pts : 0),
    },
    { header: Strings.RETURN_QTY, value: quantity.toString() },
    {
      header: Strings.EXPIRY_DATE,
      value: isMapped ? moment(expiryDate).format('DD/MM/YYYY') : '-',
    },
  ];
  const detailsLine2 = [
    {
      header: Strings.CATEGORY,
      value:
        isMapped && category
          ? Object.entries(CategoryEnum)
              .find((x) => x[1] === category)[0]
              .replace(/([a-z])([A-Z])/g, '$1 $2')
          : '-',
      valueColor:
        isMapped && category === CategoryEnum.Expired
          ? colors['lightTheme'].cherryRed
          : colors['lightTheme'].textSecondary,
    },
    {
      header: Strings.CFA_TYPE,
      value: returnType
        ? Object.entries(AllReturnTypes)
            .find((x) => x[1] === returnType)[0]
            .replace(/([a-z])([A-Z])/g, '$1 $2')
        : '-',
    },
  ];
  const detailsLine3 = [
    { header: Strings.INVOICE_NUMBER, value: invoiceNumber || '-' },
  ];
  return (
    <>
      <DetailsItemList
        list={detailsLine1}
        separator={Strings.DOT_SEPARATOR}
        showAtLast={true}
      />
      <DetailsItemList
        list={detailsLine2}
        separator={Strings.DOT_SEPARATOR}
        showAtLast={true}
      />
      <DetailsItemList list={detailsLine3} separator={Strings.DOT_SEPARATOR} />
    </>
  );
};
