import { currencyFormat } from '@zonofi/seller-helpers';
import _ from 'lodash';
import moment from 'moment';
import React, { useContext, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { Colors } from '../colors';
import { getFiscalDates } from '../helpers/helpers';
import CircularProgress from './CircularProgress';
import {
  useLazyGetDaybookSummaryQuery,
  getDateFilters,
  SelectedDateFilterType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

interface DaybookSummaryProps {
  workspaceId: string;
}

export const DaybookSummary: React.FC<DaybookSummaryProps> = ({
  workspaceId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.DAYBOOK];
  const [fetch, response] = useLazyGetDaybookSummaryQuery();

  useEffect(() => {
    if (workspaceId) {
      getData();
    }
  }, [workspaceId, date]);

  const getData = async () => {
    fetch({
      workspaceId: workspaceId,
      daybookSummaryRequest: {
        startDate: `${
          getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY')).thisFiscalStart
        } 00:00:00`,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )} 23:59:59`,
      },
    });
  };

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
            color: theme.text.primary,
          }}
        >
          {isAmount ? currencyFormat.format(value) : value}
        </Text>
        <Text
          style={{
            fontFamily: 'Fira Sans',
            fontSize: 12,
            fontWeight: '400',
            color: theme.text.primary,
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
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.feed.background,
        },
      ]}
    >
      <View
        style={{
          width: '70%',
          height: '70%',
          flexDirection: 'row',
          justifyContent: 'space-around',
        }}
      >
        <View style={{ justifyContent: 'space-between' }}>
          {display('Total Amount', response?.data?.total ?? 0, true, true)}
          {display('Total Invoices', response?.data?.invoiceCount ?? 0)}
        </View>
        <View
          style={[
            styles.verticalDivider,
            {
              backgroundColor: theme.principalCard.divider,
            },
          ]}
        />
        <View style={{ justifyContent: 'space-between' }}>
          {display('Paid', response?.data?.paid ?? 0, true)}
          {display('Unpaid Invoices', response?.data?.unpaidInvoiceCount ?? 0)}
        </View>
        <View
          style={[
            styles.verticalDivider,
            {
              backgroundColor: theme.principalCard.divider,
            },
          ]}
        />
        <View style={{ justifyContent: 'space-between' }}>
          {display('Unpaid', response?.data?.unpaid ?? 0, true)}
          {display('Due Customers', response?.data?.unpaidCustomerCount ?? 0)}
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
              calculatePercentage(response?.data?.unpaid, response?.data?.total)
            )
              ? 0
              : calculatePercentage(
                  response?.data?.unpaid,
                  response?.data?.total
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
    marginBottom: 10,
    flexDirection: 'row',
    paddingHorizontal: 30,
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 160,
  },
  verticalDivider: {
    width: 2,
    height: '75%',
    alignSelf: 'center',
  },
});
