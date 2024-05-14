import React, { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { EmptyStateView } from '../../ZonoMoneyCustomers';
import { SVGS } from '../../Assets';
import _ from 'lodash';
import { InvoiceAgingCode, InvoiceAging as aging } from '../types/enum';
import { useLazyGetInvoiceAgingGraphDataQuery } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { currencyFormat } from '@zonofi/common';

export interface InvoiceAgingProps {
  workspaceID: string;
  date: any;
}
export const HomeInvoiceAging: React.FC<InvoiceAgingProps> = ({
  workspaceID,
  date,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetch] = useLazyGetInvoiceAgingGraphDataQuery();
  useEffect(() => {
    if (workspaceID) {
      getData();
    }
  }, [workspaceID, date]);

  const getData = async () => {
    setIsLoading(true);
    const payloadObj = {
      endDate: date?.endDate,
      startDate: date?.startDate,
      workspaceId: workspaceID,
    };
    try {
      const response = await fetch(payloadObj).unwrap();
      const invoiceAgingItems = arrangeInvoiceAging(response);
      const items = invoiceAgingItems.map((item, index) => {
        return {
          duration: getMapOfInvoiceAgingCode(invoiceAgingOrder[index]) ?? '',
          Invoices: item?.valueInvoices ?? 0,
          labelData: currencyFormat.format(item?.valueInvoices ?? 0),
        };
      });
      setData(items);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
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
      const output = items.filter((item) => {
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
            key={index}
          >
            <View style={styles.cardText}>
              <Text
                style={[
                  styles.dueTextStyle,
                  { fontFamily: theme.fontConfig.regular.fontFamily },
                ]}
              >
                Due Days
              </Text>
              <Text
                style={[
                  styles.daysTextStyle,
                  { fontFamily: theme.fontConfig.regular.fontFamily },
                ]}
              >{`${x.duration}`}</Text>
            </View>
            <View style={styles.cardText}>
              <Text
                style={[
                  styles.amountTextStyle,
                  {
                    textAlign: 'right',
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                {x?.labelData}
              </Text>
              <Text
                style={[
                  styles.customerTextStyle,
                  { fontFamily: theme.fontConfig.regular.fontFamily },
                ]}
              >
                {x?.invoices}
              </Text>
            </View>
          </View>
        );
      })
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.graphs.background,
          borderColor: theme.graphs.border,
        },
      ]}
    >
      <View
        style={[
          styles.titleContainer,
          { backgroundColor: theme.graphs.header },
        ]}
      >
        <Text
          style={[
            styles.titleText,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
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
          // @ts-ignore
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
    // backgroundColor: '#21222B',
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
    // color: '#FFFFFF',
    fontSize: '14rem',
    lineHeight: '21rem',
    fontWeight: 'bold',
    // fontStyle: 'Fira Sans',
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
    // fontFamily: 'Fira Sans',
    fontSize: '10rem',
    lineHeight: '8rem',
  },
  daysTextStyle: {
    color: '#ffffff',
    // fontFamily: 'Fira Sans',
    fontWeight: 300,
    fontSize: '14rem',
  },
  amountTextStyle: {
    color: '#ffffff',
    // fontFamily: 'Fira Sans',
    fontWeight: 600,
    fontSize: '14rem',
  },
  customerTextStyle: {
    color: '#ffffff',
    // fontFamily: 'Fira Sans',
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
