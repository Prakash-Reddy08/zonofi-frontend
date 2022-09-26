import moment from 'moment';
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import CollectionBarChart from './ CollectionBarChart';
import { SVGS } from '../../Assets';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
import _ from 'lodash';
import {
  useAppSelector,
  getDayBookState,
  getUserPreferencesState,
  SelectedDateFilterType,
} from '@zonofi/seller-store';
import { getFiscalDates, updateDateFilters } from '../helpers/helpers';
import { useNavigation } from '@react-navigation/native';

export interface CollectionProps {
  CollectionByTeamMemberData: any;
  workSpaceId: string;
}
export const Collection: React.FC<CollectionProps> = ({
  CollectionByTeamMemberData,
  workSpaceId,
}) => {
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[SelectedDateFilterType.DAYBOOK];

  useEffect(() => {
    async function getData() {
      await CollectionByTeamMemberData({
        workspaceId: workSpaceId,
        startDate: getFiscalDates().thisFiscalStart,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
      });
    }
    if (workSpaceId) {
      getData();
    }
  }, [workSpaceId, date]);

  const dayBookData = useAppSelector(getDayBookState);

  const navigation = useNavigation();

  const navigateViewAllCollection = () => {
    updateDaybookFilterInfo();
    //@ts-ignore
    navigation.navigate('daybook', {
      screen: 'teamCollection',
      params: {
        isDaybook: true,
      },
    });
  };

  const updateDaybookFilterInfo = () => {
    updateDateFilters(
      SelectedDateFilterType.TEAM_MEMBER_COLLECTION,
      moment(getFiscalDates().thisFiscalStart, 'YYYY-MM-DD').format(
        'DD/MM/YYYY'
      ),
      date.endDate,
      date.type
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Collection by team members</Text>
        {!_.isNull(dayBookData?.todaysCollectionByTeamMember) &&
          !_.isEmpty(dayBookData?.todaysCollectionByTeamMember?.records) && (
            <TouchableOpacity onPress={() => navigateViewAllCollection()}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          )}
      </View>
      {dayBookData?.todaysCollectionByTeamMemberLoadingState ? (
        !_.isNull(dayBookData?.todaysCollectionByTeamMember) &&
        !_.isEmpty(dayBookData?.todaysCollectionByTeamMember?.records) ? (
          <CollectionBarChart
            data={_.sortBy(
              dayBookData?.todaysCollectionByTeamMember.records,
              (o) => o.amount
            )?.slice(0, 8)}
          />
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
  emptyState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '84%',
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
});

export default Collection;
