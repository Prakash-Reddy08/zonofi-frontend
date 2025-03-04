// import { Calendar } from '@zonofi/commerce-design-system';
import {
  Customer,
  CustomerRecordsEntity,
  PrincipalLedgerResponse,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  VoucherType,
} from '@zonofi/seller-rtk-store';
import {
  checkRouteType,
  colors,
  Pagination,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import LedgerDropDown from '../ledger-drop-down/ledger-drop-down';
import LedgerSummaryCard from '../ledger-summary-card/ledger-summary-card';
import LedgerFilterOptions from '../ledger-filter-options/ledger-filter-options';

/* eslint-disable-next-line */
export interface LedgerHeaderProps {
  setOpenModal: (state: boolean) => void;
  selectedCustomer: CustomerRecordsEntity;
  dateSelectionRange: { startDate: Date; endDate: Date };
  setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  pageNo: number;
  setPageNo?: (value: number) => void;
  lastPage: number;
  summaryData: PrincipalLedgerResponse;
  voucherTypes: VoucherType[];
  setSelectedFilter: React.Dispatch<React.SetStateAction<Map<string, string>>>;
  selectedFilter: Map<string, string>;
}

export const LedgerHeader: React.FC<LedgerHeaderProps> = ({
  setOpenModal,
  selectedCustomer,
  dateSelectionRange,
  setDateSelectionRange,
  startRecord,
  endRecord,
  totalRecords,
  pageNo,
  setPageNo,
  lastPage,
  summaryData,
  voucherTypes,
  setSelectedFilter,
  selectedFilter,
}) => {
  const [isDateRange, setIsDateRange] = useState(false);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const summary = [
    {
      heading: 'Opening Balance',
      value: Strings.AMOUNT_RUPPES.replace(
        'X',
        (summaryData?.openingBalance ?? 0).toLocaleString()
      ),
      bold: true,
      color: theme.status.default,
    },
    {
      heading: 'Debited',
      value: Strings.AMOUNT_RUPPES.replace(
        'X',
        (summaryData?.debitAmount ?? 0).toLocaleString()
      ),
      color: theme.principalCard.success,
    },
    {
      heading: 'Credited',
      value: Strings.AMOUNT_RUPPES.replace(
        'X',
        (summaryData?.creditAmount ?? 0).toLocaleString()
      ),
      color: theme.principalCard.danger,
    },
    {
      heading: 'To Pay',
      value: Strings.AMOUNT_RUPPES.replace(
        'X',
        (summaryData?.closingBalance ?? 0).toLocaleString()
      ),
      color:
        (summaryData?.creditAmount ?? 0) > (summaryData?.debitAmount ?? 0)
          ? theme.principalCard.danger
          : theme.principalCard.success,
      bold: true,
    },
    // {
    //   heading: 'Credit Limit',
    //   value: Strings.AMOUNT_RUPPES.replace('X', (1874.45).toLocaleString()),
    //   color: colors.crayolaGreen.color,
    //   bold: true,
    // },
  ];
  return (
    <View
      style={{
        // backgroundColor: colors.darkGunmetal.color,
        backgroundColor: theme.table.card,
        width: '99%',
        paddingVertical: '1%',
        // paddingHorizontal: '2%',
        flexDirection: 'row',
        alignItems: 'center',
        zIndex: 300,
        justifyContent: 'space-between',
        // borderTopLeftRadius: 10,
        // borderTopRightRadius: 10,
        paddingRight: 10,
        paddingLeft: 20,
        borderRadius: 10,
        margin: 10,
        alignSelf: 'center',
      }}
    >
      {checkRouteType(principalWorkspaceDetails?.type ?? '') === 'sales' && (
        <LedgerDropDown
          selectedCustomer={selectedCustomer}
          setOpenModal={setOpenModal}
        />
      )}
      <LedgerSummaryCard data={summary} />

      <View
        style={{
          marginRight: 5,
          alignItems: 'flex-end',
          flexDirection: 'column',
        }}
      >
        <LedgerFilterOptions
          voucherTypes={voucherTypes}
          setSelectedFilter={setSelectedFilter}
          selectedFilter={selectedFilter}
        />
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ marginRight: 10 }}>
            <Pagination
              startRecord={startRecord}
              endRecord={endRecord}
              totalRecords={totalRecords}
              pageNo={pageNo}
              lastPage={lastPage}
              setPageNo={setPageNo}
            />
          </View>
          {/* <Calendar
            startDate={dateSelectionRange?.startDate ?? new Date()}
            endDate={dateSelectionRange?.endDate ?? new Date()}
            setDateSelectionRange={setDateSelectionRange}
            setDateRange={setIsDateRange}
          /> */}
        </View>
      </View>
    </View>
  );
};

export default LedgerHeader;
