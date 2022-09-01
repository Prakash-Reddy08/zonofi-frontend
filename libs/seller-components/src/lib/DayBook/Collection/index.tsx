import { useAppSelector } from '../../../Hooks/useReduxHook';
import moment from 'moment';
import React, { useEffect } from 'react';
import { Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getDayBookState } from 'State/Ducks/DayBook/DayBookSlice';
import CollectionBarChart from './ CollectionBarChart';
import WarningIcon from '../../../Assets/warningSymbol.svg';
import { EmptyStateView } from '../../ZonoMoneyCustomers/common/EmptyStateView';
import _ from 'lodash';
import { getUserPreferencesState } from '../../../State/Ducks/UserPreferences/Operations';
import { UserPreferenceEnum } from '../../../State/Ducks/UserPreferences/userPreferencesModel';

export interface CollectionProps {
  CollectionByTeamMemberData: any;
  workSpaceId: string;
}
export const Collection: React.FC<CollectionProps> = ({
  CollectionByTeamMemberData,
  workSpaceId,
}) => {
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date = userPreferencesData?.data[UserPreferenceEnum.DAYBOOK];
  useEffect(() => {
    async function getData() {
      await CollectionByTeamMemberData({
        workspaceId: workSpaceId,
        startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD',
        )}`,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
        // startDate: '2022-07-19',
        // endDate: '2022-07-20',
      });
    }
    if (workSpaceId) {
      getData();
    }
  }, [workSpaceId, date]);

  const dayBookData = useAppSelector(getDayBookState);

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Todays Collection by team members</Text>
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.viewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      {dayBookData?.todaysCollectionByTeamMemberLoadingState ? (
        dayBookData?.todaysCollectionByTeamMember?.length > 0 ? (
          <CollectionBarChart
            data={_.sortBy(
              dayBookData?.todaysCollectionByTeamMember,
              (o) => o.amount,
            )?.slice(0, 8)}
          />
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
