import moment from 'moment';
import React, { useContext, useEffect } from 'react';
import { Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import CollectionBarChart from './ CollectionBarChart';
import { SVGS } from '../../Assets';
import { EmptyStateView } from '../../ZonoMoneyCustomers/EmptyStateView';
import _ from 'lodash';
import { updateDateFilters } from '../helpers/helpers';
import {
  getDateFilters,
  useLazyGetCollectionByTeamMembersQuery,
  SelectedDateFilterType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, ThemeContext, getZonoMoneyRoute } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

export interface CollectionProps {
  workSpaceId: string;
}
export const Collection: React.FC<CollectionProps> = ({ workSpaceId }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date =
    selectedDateFilters[SelectedDateFilterType.TEAM_MEMBER_COLLECTION];
  const [fetch, response] = useLazyGetCollectionByTeamMembersQuery();
  useEffect(() => {
    async function getData() {
      fetch({
        workspaceId: workSpaceId,
        startDate: `${moment(date?.startDate, 'DD/MM/YYYY').format(
          'YYYY-MM-DD'
        )}`,
        endDate: `${moment(date?.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')}`,
      });
    }
    if (workSpaceId) {
      getData();
    }
  }, [workSpaceId, date]);

  const navigate = useNavigate();

  const navigateViewAllCollection = () => {
    updateDaybookFilterInfo();
    navigate(
      `${getZonoMoneyRoute(
        ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
        ALL_ROUTES.TEAM_COLLECTION.path
      )}?isDaybook=true`
    );
  };

  const updateDaybookFilterInfo = () => {
    updateDateFilters(
      SelectedDateFilterType.TEAM_MEMBER_COLLECTION,
      date.startDate,
      date.endDate,
      date.type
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
        <Text style={[styles.titleText, { color: theme.text.primary }]}>
          Collection by team members
        </Text>
        {!_.isNull(response?.data) && !_.isEmpty(response?.data?.records) && (
          <TouchableOpacity onPress={() => navigateViewAllCollection()}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        )}
      </View>
      {response?.isSuccess ? (
        !_.isNull(response?.data) && !_.isEmpty(response?.data?.records) ? (
          <CollectionBarChart
            data={response?.data?.records?.slice(0, 8).reverse()}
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
