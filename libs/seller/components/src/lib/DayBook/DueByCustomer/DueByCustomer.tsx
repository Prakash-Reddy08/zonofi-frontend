import React, { useContext, useEffect } from 'react';
import { Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment';
import _ from 'lodash';
import { SVGS } from '../../Assets';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
import { useNavigation } from '@react-navigation/native';
import { currencyFormat } from '@zonofi/seller-helpers';
import { getFiscalDates } from '../helpers/helpers';
import {
  useLazyGetDueTodayByCustomersQuery,
  getDateFilters,
  SelectedDateFilterType,
  useAppSelector,
  DueTodayByCustomersResponse,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

export interface DueByCustomerProps {
  workspaceID: string;
}
export const DueByCustomer: React.FC<DueByCustomerProps> = ({
  workspaceID,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.DAYBOOK];

  const [fetch, response] = useLazyGetDueTodayByCustomersQuery();

  useEffect(() => {
    async function getData() {
      fetch({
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

  const dueByCustomerCard = (data: DueTodayByCustomersResponse[]) => {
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
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.feed.background,
        },
      ]}
    >
      <View style={styles.titleContainer}>
        <Text
          style={[
            styles.titleText,
            {
              color: theme.text.primary,
            },
          ]}
        >
          Due by customers
        </Text>
        {!_.isEmpty(response?.data) && (
          <TouchableOpacity onPress={() => navigateViewAllCustomer()}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        )}
      </View>
      {response?.isSuccess ? (
        !_.isEmpty(response?.data) ? (
          dueByCustomerCard(response?.data)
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
