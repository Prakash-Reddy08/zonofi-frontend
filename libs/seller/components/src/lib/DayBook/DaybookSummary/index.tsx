import { currencyFormat } from '@zonofi/seller-helpers';
import {
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
  useAppSelector,
} from '@zonofi/seller-store';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { Colors } from '../colors';
import { getFiscalDates } from '../helpers/helpers';
import CircularProgress from './CircularProgress';

interface DaybookSummaryProps {
  workspaceId: string;
  getDaybookSummary: any;
}

export const DaybookSummary: React.FC<DaybookSummaryProps> = ({
  workspaceId,
  getDaybookSummary,
}) => {
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[SelectedDateFilterType.DAYBOOK];

  useEffect(() => {
    if (workspaceId) {
      getData();
    }
  }, [workspaceId, date]);

  const getData = async () => {
    const resp = await getDaybookSummary({
      workspaceId: workspaceId,
      startDate: `${
        getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY')).thisFiscalStart
      } 00:00:00`,
      endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
    });
  };

  const dayBookData = useAppSelector(getDayBookState);

  const display = (
    title: string,
    value: number,
    isAmount = false,
    highlight = false
  ) => {
    return (
      <View>
        <Text
          style={{
            fontFamily: 'Fira Sans',
            fontSize: RFPercentage(1.8),
            fontWeight: '400',
            color: Colors.zonoWhite,
          }}
        >
          {isAmount ? currencyFormat.format(value) : value}
        </Text>
        <Text
          style={{
            fontFamily: 'Fira Sans',
            fontSize: 12,
            fontWeight: '400',
            color: Colors.zonoWhite,
          }}
        >
          {title}
        </Text>
        {highlight && (
          <View
            style={{
              backgroundColor: Colors.iguanaGreen,
              height: 2,
              marginVertical: 5,
            }}
          />
        )}
      </View>
    );
  };

  const calculatePercentage = (partialValue, totalValue) => {
    return 100 - _.round((100 * partialValue) / totalValue, 0);
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          width: '70%',
          height: '70%',
          flexDirection: 'row',
          justifyContent: 'space-around',
        }}
      >
        <View style={{ justifyContent: 'space-between' }}>
          {display(
            'Total Amount',
            dayBookData?.daybookSummary?.total ?? 0,
            true,
            true
          )}
          {display(
            'Total Invoices',
            dayBookData?.daybookSummary?.invoiceCount ?? 0
          )}
        </View>
        <View style={styles.verticalDivider} />
        <View style={{ justifyContent: 'space-between' }}>
          {display('Paid', dayBookData?.daybookSummary?.paid ?? 0, true)}
          {display(
            'Unpaid Invoices',
            dayBookData?.daybookSummary?.unpaidInvoiceCount ?? 0
          )}
        </View>
        <View style={styles.verticalDivider} />
        <View style={{ justifyContent: 'space-between' }}>
          {display('Unpaid', dayBookData?.daybookSummary?.unpaid ?? 0, true)}
          {display(
            'Due Customers',
            dayBookData?.daybookSummary?.unpaidCustomerCount ?? 0
          )}
        </View>
      </View>
      <View
        style={{
          width: '20%',
          height: '90%',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress
          percent={
            isNaN(
              calculatePercentage(
                dayBookData?.daybookSummary?.unpaid,
                dayBookData?.daybookSummary?.total
              )
            )
              ? 0
              : calculatePercentage(
                  dayBookData?.daybookSummary?.unpaid,
                  dayBookData?.daybookSummary?.total
                )
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    height: '25%',
    width: '100%',
    backgroundColor: Colors.zonoPrimaryDark,
    marginBottom: 10,
    flexDirection: 'row',
    paddingHorizontal: 30,
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 160,
  },
  verticalDivider: {
    backgroundColor: Colors.whiteOpacity10,
    width: 2,
    height: '75%',
    alignSelf: 'center',
  },
});
