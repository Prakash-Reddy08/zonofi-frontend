import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useAppSelector } from '../../../Hooks/useReduxHook';
import { getDayBookState } from 'State/Ducks/DayBook/Operations';
import { DueTodayByCustomerSegment } from 'State/Ducks/DayBook/DayBookModel';
import moment from 'moment';
import _ from 'lodash';
import WarningIcon from '../../../Assets/warningSymbol.svg';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
import { getUserPreferencesState } from '../../../State/Ducks/UserPreferences/Operations';
import { UserPreferenceEnum } from '../../../State/Ducks/UserPreferences/userPreferencesModel';

export interface DueByCustomerProps {
  workspaceID: string;
  DueByCustomerData: any;
}
export const DueByCustomer: React.FC<DueByCustomerProps> = ({
  workspaceID,
  DueByCustomerData,
}) => {
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date = userPreferencesData?.data[UserPreferenceEnum.DAYBOOK];
  useEffect(() => {
    async function getData() {
      await DueByCustomerData({
        workspaceId: workspaceID,
        startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )}`,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
      });
    }
    if (workspaceID) {
      getData();
    }
  }, [workspaceID, date]);

  const dayBookState = useAppSelector(getDayBookState);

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
        <Text style={styles.titleText}>Due Today by Customer</Text>
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      {dayBookState?.dueTodayByCustomerSegmentsLoadingState ? (
        !_.isEmpty(dayBookState?.dueTodayByCustomerSegments) ? (
          dueByCustomerCard(dayBookState?.dueTodayByCustomerSegments)
        ) : (
          <View style={styles.emptyState}>
            <EmptyStateView
              link={WarningIcon}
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
