import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment';
import _ from 'lodash';
import { SVGS } from '../../Assets';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
import {
  useAppSelector,
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
  DueTodayByCustomerSegment,
} from '@zonofi/seller-store';
import { useNavigation } from '@react-navigation/native';
import { currencyFormat } from '@zonofi/seller-helpers';
import { getFiscalDates } from '../helpers/helpers';

export interface DueByCustomerProps {
  workspaceID: string;
  DueByCustomerData: any;
}
export const DueByCustomer: React.FC<DueByCustomerProps> = ({
  workspaceID,
  DueByCustomerData,
}) => {
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[SelectedDateFilterType.DAYBOOK];

  useEffect(() => {
    async function getData() {
      await DueByCustomerData({
        workspaceId: workspaceID,
        startDate: getFiscalDates(moment(date?.endDate, 'DD/MM/YYYY'))
          .thisFiscalStart,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
      });
    }
    if (workspaceID) {
      getData();
    }
  }, [workspaceID, date]);

  const dayBookState = useAppSelector(getDayBookState);

  const navigation = useNavigation();

  const navigateViewAllCustomer = () => {
    //@ts-ignore
    navigation.navigate('daybook', {
      screen: 'dueByCustomerReport',
      params: {
        isDaybook: true,
      },
    });
  };

  const getCardColour = (index: number) => {
    const colours = ['#8B362C', '#A84F44', '#BC5B50', '#D1685D'];
    return colours[index];
  };

  const dueByCustomerCard = (data: DueTodayByCustomerSegment[]) => {
    return (
      data &&
      data?.map((x, index) => {
        return (
          <View
            style={[styles.dueCard, { backgroundColor: getCardColour(index) }]}
            // key={index}
          >
            <View style={styles.cardText}>
              <Text style={styles.dueTextStyle}>Due Days</Text>
              <Text style={styles.daysTextStyle}>{`${x.segment} Days`}</Text>
            </View>
            <View style={styles.cardText}>
              <Text style={[styles.amountTextStyle, { textAlign: 'right' }]}>
                {currencyFormat.format(Number(x?.amount) ?? 0)}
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
        <Text style={styles.titleText}>Due by customers</Text>
        {!_.isEmpty(dayBookState?.dueTodayByCustomerSegments) && (
          <TouchableOpacity onPress={() => navigateViewAllCustomer()}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        )}
      </View>
      {dayBookState?.dueTodayByCustomerSegmentsLoadingState ? (
        !_.isEmpty(dayBookState?.dueTodayByCustomerSegments) ? (
          dueByCustomerCard(dayBookState?.dueTodayByCustomerSegments)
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
    width: '49.5%',
    backgroundColor: '#21222B',
    borderRadius: 6,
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
