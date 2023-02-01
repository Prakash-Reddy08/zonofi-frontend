import { Calendar } from '@zonofi/commerce-design-system';
import { CustomerRecordsEntity } from '@zonofi/seller-rtk-store';
import { colors, Strings } from '@zonofi/shared';
import moment from 'moment';
import React, { useState } from 'react';
import { View } from 'react-native';
import LedgerDropDown from '../ledger-drop-down/ledger-drop-down';
import LedgerSummaryCard from '../ledger-summary-card/ledger-summary-card';

/* eslint-disable-next-line */
export interface LedgerHeaderProps {
  setOpenModal: (state: boolean) => void;
  selectedCustomer: CustomerRecordsEntity;
}

export const LedgerHeader: React.FC<LedgerHeaderProps> = ({
  setOpenModal,
  selectedCustomer,
}) => {
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });

  const [isDateRange, setIsDateRange] = useState(false);
  const summaryData = [
    {
      heading: 'Opening Balance',
      value: Strings.AMOUNT_RUPPES.replace('X', (2874.45).toLocaleString()),
      bold: true,
    },
    {
      heading: 'Debited',
      value: Strings.AMOUNT_RUPPES.replace('X', (2000).toLocaleString()),
      color: colors.persianOrange.color,
    },
    {
      heading: 'Credited',
      value: Strings.AMOUNT_RUPPES.replace('X', (2000).toLocaleString()),
      color: colors.crayolaGreen.color,
    },
    {
      heading: 'To Pay',
      value: Strings.AMOUNT_RUPPES.replace('X', (874.45).toLocaleString()),
      color: colors.venetianRed.color,
      bold: true,
    },
    {
      heading: 'Credit Limit',
      value: Strings.AMOUNT_RUPPES.replace('X', (1874.45).toLocaleString()),
      color: colors.crayolaGreen.color,
      bold: true,
    },
  ];
  return (
    <View
      style={{
        backgroundColor: colors.darkGunmetal.color,
        width: '100%',
        paddingVertical: '1%',
        paddingHorizontal: '2%',
        flexDirection: 'row',
      }}
    >
      <LedgerDropDown
        selectedCustomer={selectedCustomer}
        setOpenModal={setOpenModal}
      />
      <LedgerSummaryCard data={summaryData} />
      <Calendar
        startDate={dateSelectionRange.startDate}
        endDate={dateSelectionRange.endDate}
        setDateSelectionRange={setDateSelectionRange}
        setDateRange={setIsDateRange}
      />
    </View>
  );
};

export default LedgerHeader;
