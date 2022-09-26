import React, { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { EmptyStateView } from '../ZonoMoneyCustomers';
import { SVGS } from '../Assets';
import _ from 'lodash';
import {
  getDayBookState,
  DueTodayByCustomerSegment,
  useAppSelector,
  getUserPreferencesState,
  SelectedDateFilterType,
} from '@zonofi/seller-store';

export interface InvoiceAgingProps {
  workspaceID: string;
  invoiceAgingData: any;
}
export const HomeInvoiceAging: React.FC<InvoiceAgingProps> = ({
  workspaceID,
  invoiceAgingData,
}) => {
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[SelectedDateFilterType.HOME];
  useEffect(() => {
    async function getData() {
      await invoiceAgingData({
        startDate: date?.startDate,
        endDate: date?.endDate,
        workspaceId: workspaceID,
      });
    }
    if (workspaceID) {
      getData();
    }
  }, [workspaceID, date]);

  const invoiceAgingState = useAppSelector(getDayBookState);
  const getCardColour = (index: number) => {
    const colours = ['#8B362C', '#A84F44', '#BC5B50', '#D1685D'];
    return colours[index];
  };
  const InvoiceAgingCard = (data: DueTodayByCustomerSegment[]) => {
    return (
      data &&
      data?.map((x, index) => {
        return (
          <View
            style={[styles.dueCard, { backgroundColor: getCardColour(index) }]}
          >
            <View style={styles.cardText}>
              <Text style={styles.dueTextStyle}>Due Days</Text>
              <Text style={styles.daysTextStyle}>{`${x.segment} Days`}</Text>
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.amountTextStyle, { textAlign: 'right' }]}>
                {x?.amount ? `₹${x?.amount?.toFixed(2)}` : '₹0'}
              </Text>
              <Text style={styles.customerTextStyle}>
                {x?.countOfCustomers} customers
              </Text>
            </View>
          </View>
        );
      })
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>InvoiceAging</Text>
      </View>
      {invoiceAgingState?.dueTodayByCustomerSegmentsLoadingState ? (
        !_.isEmpty(invoiceAgingState?.dueTodayByCustomerSegments) ? (
          InvoiceAgingCard(invoiceAgingState?.dueTodayByCustomerSegments)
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
    backgroundColor: '#21222B',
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
    color: '#FFFFFF',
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
