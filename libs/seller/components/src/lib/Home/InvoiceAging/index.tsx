import React, { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { EmptyStateView } from '../../ZonoMoneyCustomers';
import { SVGS } from '../../Assets';
import _ from 'lodash';
import {
  getDayBookState,
  DueTodayByCustomerSegment,
  useAppSelector,
  getUserPreferencesState,
  SelectedDateFilterType,
} from '@zonofi/seller-store';
import { InvoiceAgingCode, InvoiceAging as aging } from '../types/enum';
import { currencyFormat } from '@zonofi/seller-helpers';
import moment from 'moment';
import { ThemeContext } from '@zonofi/shared';

export interface InvoiceAgingProps {
  workspaceID: string;
  invoiceAgingData: any;
}
export const HomeInvoiceAging: React.FC<InvoiceAgingProps> = ({
  workspaceID,
  invoiceAgingData,
}) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date = userPreferencesData?.selectedDateFilters
    ? userPreferencesData?.selectedDateFilters[SelectedDateFilterType.HOME]
    : {
        endDate: moment().format('DD/MM/YYYY'),
        startDate: moment().format('DD/MM/YYYY'),
        type: 'Today',
      };
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    if (workspaceID) {
      getData();
    }
  }, [workspaceID, date]);

  const getData = async () => {
    setIsLoading(true);
    let payloadObj = {
      endDate: date?.endDate,
      startDate: date?.startDate,
      workspaceId: workspaceID,
    };
    const response = await invoiceAgingData(payloadObj);
    if (response?.status === 200) {
      let invoiceAgingItems = arrangeInvoiceAging(response?.data);
      let items = invoiceAgingItems.map((item, index) => {
        return {
          duration: getMapOfInvoiceAgingCode(invoiceAgingOrder[index]) ?? '',
          Invoices: item?.valueInvoices ?? 0,
          labelData: currencyFormat.format(item?.valueInvoices ?? 0),
        };
      });
      setData(items);
    }
    setIsLoading(false);
  };

  const getMapOfInvoiceAgingCode = (code: string) => {
    switch (code) {
      case InvoiceAgingCode.NO_DUE:
        return aging.NO_DUE;
      case InvoiceAgingCode.ZERO_TO_FIFTEEN:
        return aging.ZERO_TO_FIFTEEN;
      case InvoiceAgingCode.FIFTEEN_TO_THIRTY:
        return aging.FIFTEEN_TO_THIRTY;
      case InvoiceAgingCode.GREATER_THAN_THIRTY:
        return aging.GREATER_THAN_THIRTY;
      default:
        return null;
    }
  };

  const invoiceAgingOrder = [
    InvoiceAgingCode.NO_DUE,
    InvoiceAgingCode.ZERO_TO_FIFTEEN,
    InvoiceAgingCode.FIFTEEN_TO_THIRTY,
    InvoiceAgingCode.GREATER_THAN_THIRTY,
  ];

  const arrangeInvoiceAging = (items) => {
    const order = invoiceAgingOrder;
    const finalOrder = order.map((value) => {
      let output = items.filter((item) => {
        if (item.durationType === value) {
          return item;
        }
      });
      return output[0];
    });
    return finalOrder;
  };
  const getCardColour = (index: number) => {
    const colours = ['#8B362C', '#A84F44', '#BC5B50', '#D1685D'];
    return colours[index];
  };
  const InvoiceAgingCard = (data) => {
    return (
      data &&
      data?.map((x, index) => {
        return (
          <View
            style={[styles.dueCard, { backgroundColor: getCardColour(index) }]}
          >
            <View style={styles.cardText}>
              <Text style={styles.dueTextStyle}>Due Days</Text>
              <Text style={styles.daysTextStyle}>{`${x.duration}`}</Text>
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.amountTextStyle, { textAlign: 'right' }]}>
                {x?.labelData}
              </Text>
              <Text style={styles.customerTextStyle}>{x?.invoices}</Text>
            </View>
          </View>
        );
      })
    );
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.background.primary }]}
    >
      <View
        style={[
          styles.titleContainer,
          { backgroundColor: theme.header.primary },
        ]}
      >
        <Text style={[styles.titleText, { color: theme.text.primary }]}>
          InvoiceAging
        </Text>
      </View>
      {!isLoading ? (
        !_.isEmpty(data) ? (
          InvoiceAgingCard(data)
        ) : (
          <View style={styles.emptyState}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={'At this moment, there is no data.'}
            />
          </View>
        )
      ) : (
        <ActivityIndicator
          color="#9295A5"
          size={'large'}
          style={{
            height: '9.25vh',
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    height: '100%',
    width: '49.2%',
    borderRadius: 6,
    marginRight: '1.5%',
  },
  titleContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '16%',
    padding: 10,
  },
  titleText: {
    fontSize: '16rem',
    lineHeight: '21rem',
    fontWeight: 'bold',
    fontStyle: 'Fira Sans',
  },
  viewAllText: {
    color: '#4CA6D0',
    textDecorationLine: 'underline',
    fontSize: '12rem',
    lineHeight: '16rem',
    fontStyle: 'Fira Sans',
  },
  dueCard: {
    width: '100%',
    height: '21%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  dueTextStyle: {
    color: '#ffffff',
    fontFamily: 'Fira Sans',
    fontSize: '10rem',
    lineHeight: '8rem',
  },
  daysTextStyle: {
    color: '#ffffff',
    fontFamily: 'Fira Sans',
    fontWeight: 300,
    fontSize: '14rem',
  },
  amountTextStyle: {
    color: '#ffffff',
    fontFamily: 'Fira Sans',
    fontWeight: 600,
    fontSize: '14rem',
  },
  customerTextStyle: {
    color: '#ffffff',
    fontFamily: 'Fira Sans',
    fontSize: '10rem',
    lineHeight: '8rem',
  },
  emptyState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '84%',
  },
});
