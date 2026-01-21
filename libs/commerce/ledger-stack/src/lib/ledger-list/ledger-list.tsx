import { SVGS } from '@zonofi/commerce-design-system';
import { getFormattedAmount } from '@zonofi/common';
import {
  PartyAccountBook,
  useGetLoggedInUserType,
  ColumnConfig,
  ColumnKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  SHARED_SVGS,
  ThemeContext,
  getLedgerDocType,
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
  setSelectedId: (value: string) => void;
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
  setSelectedId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const loggedInUserType = useGetLoggedInUserType();

  const textStyle = {
    fontSize: 16,
    fontFamily: theme.fontConfig.regular.fontFamily,
  };

  const getReconFlag = () => (
    <p
      style={{
        fontFamily: theme.fontConfig.regular.fontFamily,
        fontSize: 11,
        padding: 2,
        paddingLeft: 4,
        paddingRight: 4,
        height: 17,
        width: 75,
        marginTop: 0,
        marginBottom: 0,
        color: theme.orderStatusTags.waiting.text,
        backgroundColor: theme.orderStatusTags.waiting.backgroundColor,
        borderRadius: theme.orderStatusTags.waiting.borderRadius,
      }}
    >
      Recon-Pending
    </p>
  );

  const getRowCellDataMap = (ledgers: PartyAccountBook[]) => {
    return ledgers?.map((ledger) => {
      return {
        documentNumber: (
          <div style={{ display: 'flex', flexDirection: 'column', margin: 0 }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                marginBottom: 2,
                marginTop: 0,
              }}
            >
              {ledger?.docNumber}
            </p>
            {ledger?.isProvisional && getReconFlag()}
          </div>
        ),
        date: ledger?.transactionDate
          ? moment(ledger?.transactionDate).format('DD/MM/YYYY')
          : '-',
        division: ledger?.divisionName ?? '-',
        documentType: (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <span
              className="primary-font-regular"
              style={{
                fontSize: '14px',
                lineHeight: '20px',
                color: '#262626',
              }}
            >
              {ledger?.transactionTypeName || '-'}
            </span>
            <span
              className="primary-font-regular"
              style={{
                fontSize: '12px',
                lineHeight: '18px',
                color: '#8c8c8c',
              }}
            >
              {getLedgerDocType(ledger?.transactionType || '-')}
            </span>
          </div>
        ),
        credited: (
          <Text
            style={{
              color:
                loggedInUserType === 'distributor'
                  ? theme.orderStatusTags.cancelled.text
                  : colors.middleGreen.color,
              ...textStyle,
            }}
          >
            {' '}
            {getFormattedAmount(ledger?.creditAmount, true)}
          </Text>
        ),
        debited: (
          <Text
            style={{
              color:
                loggedInUserType === 'distributor'
                  ? colors.middleGreen.color
                  : theme.orderStatusTags.cancelled.text,
              ...textStyle,
            }}
          >
            {getFormattedAmount(ledger?.debitAmount, true)}
          </Text>
        ),
        referenceNumber: ledger?.chequeNumber ?? '-',
        clearingDate: ledger?.clearingDate
          ? moment(ledger?.clearingDate).format('DD/MM/YYYY')
          : '-',
        balance: (
          <Text style={{ color: theme.text.primary, ...textStyle }}>
            {ledger.balance === 0
              ? getFormattedAmount(0, true)
              : ledger.balance > 0
                ? `DR ${getFormattedAmount(ledger.balance, true)}`
                : `CR ${getFormattedAmount(Math.abs(ledger.balance), true)}`}
          </Text>
        ),
        action:
          ledger.paymentId && ledger?.transactionType !== 'CN' ? (
            <TouchableOpacity
              onPress={() => {
                setSelectedId(ledger?.id);
                handleNavigate(ledger.paymentId ?? '');
              }}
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
    SHARED_SVGS.SortIcon,
    handleNavigate
  );

  return (
    <View style={{ zIndex: -1, flex: 1 }}>
      <AllInclusiveTable
        data={getRowCellDataMap(ledgers) ?? []}
        columns={newColumns}
        wrapperClassName="fixActionColumn"
      />
    </View>
  );
};

export default LedgerList;
