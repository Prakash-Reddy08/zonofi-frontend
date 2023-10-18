import { SVGS } from '@zonofi/commerce-design-system';
import { PartyAccountBook } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

/* eslint-disable-next-line */
export interface LedgerListProps {
  ledgers: any;
  isSales: boolean;
  // navigate: (path?: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (value: string) => void;
}

export const LedgerList: React.FC<LedgerListProps> = ({
  ledgers,
  isSales,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const getDocType = (type: string) => {
    switch (type) {
      case 'INV':
        return 'Purchase Invoice';
      case 'PYMNT':
        return 'Payment Transaction';
      case 'CN':
        return 'Credit Note';
      case 'DN':
        return 'Debit Note';
      case 'COB':
        return 'Credit Opening Balance';
      case 'DOB':
        return 'Debit Opening Balance';
      default:
        return '';
    }
  };
  const textStyle = {
    fontSize: 16,
    fontFamily: theme.fontConfig.regular.fontFamily,
  };

  const getCreditAmount = (ledger:any, isSales: boolean, debitAmt: number, creditAmt: number) => {
   if(isSales){
    return ledger?.creditAmount
   } else if(!isSales){
    return ledger?.debitAmount
  }
  }

  const getDebitAmount = (ledger:any, isSales: boolean, debitAmt: number, creditAmt: number) => {
    if(isSales){
      return ledger?.debitAmount
    } else if(!isSales){
    return ledger?.creditAmount
   }
   }

  const getRowCellDataMap = (ledgers: PartyAccountBook[]) => {
    return ledgers?.map((ledger) => {
      return {
        documentNumber: ledger?.docNumber ?? '-',
        date: ledger?.transactionDate
          ? moment(ledger?.transactionDate).format('DD/MM/YYYY')
          : '-',
        documentType: getDocType(ledger?.transactionType),
        credited: (
          <Text style={{ color: colors.middleGreen.color, ...textStyle }}>
            {' '}
            {getFormattedAmount(getCreditAmount(ledger, isSales, ledger?.debitAmount, ledger?.creditAmount))}
          </Text>
        ),
        debited: (
          <Text
            style={{
              color: theme.orderStatusTags.cancelled.text,
              ...textStyle,
            }}
          >
          {getFormattedAmount(getDebitAmount(ledger, isSales, ledger?.debitAmount, ledger?.creditAmount))}
          </Text>
        ),
        balance: (
          <Text style={{ color: theme.text.primary, ...textStyle }}>
            {getFormattedAmount(ledger.balance)}
          </Text>
        ),
        action: ledger.paymentId ? (
          <TouchableOpacity
            onPress={() => handleNavigate(ledger.paymentId ?? '')}
          >
            <Image
              resizeMode="contain"
              source={{ uri: SVGS.RightArrowCircleIcon }}
              style={{
                width: 16,
                height: 16,
              }}
            />
          </TouchableOpacity>
        ) : (
          ''
        ),
      };
    });
  };
  const newColumns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate
  );

  return (
    <View style={{ zIndex: -1, flex: 1 }}>
      <AllInclusiveTable
        data={getRowCellDataMap(ledgers) ?? []}
        columns={newColumns}
        className
      />
    </View>
  );
};

export default LedgerList;
