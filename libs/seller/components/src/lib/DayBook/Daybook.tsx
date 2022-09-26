import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment-timezone';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import { DueByCustomer } from './DueByCustomer';
import { Collection } from './Collection/Collection';
import { DueByRoute } from './DueByRoute';
import { DaybookSummary } from './DaybookSummary';
import { TimeLine } from './TimeLine';
import Header from './Header';
import useDaybookPage from './DateFilter/custom-hooks/getDaybookScreen';
import DayPickerModal from './DateFilter/DayPickerModal/DayPickerModal';
import ZonoMoneyHeader from '../ZonoMoney/ZonoMoneyHeader';
import { connect } from 'react-redux';
import {
  dayBookOperations,
  userOperations,
  workspacesOperations,
  eventsOperations,
  getUserPreferencesState,
  updateFilterInfo,
  getDayBookLastRefreshedDateTime,
  updateDayBookLastRefreshedDateTime,
  EntityType,
  useAppSelector,
  dispatch,
  SelectedDateFilterType,
} from '@zonofi/seller-store';
import { updateDateFilters } from './helpers/helpers';

const Daybook = (props) => {
  const {
    workspace,
    DueByCustomerData,
    CollectionByTeamMemberData,
    getEvents,
    DueByRouteData,
    events,
    getDaybookSummary,
  } = props;

  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const userPreferencesData = useAppSelector(getUserPreferencesState);
  const date =
    userPreferencesData?.selectedDateFilters[SelectedDateFilterType.DAYBOOK];
  const { getDateFilter } = useDaybookPage(date);

  const updateDaybookFilterInfo = (startDate, endDate, selectedId) => {
    updateDateFilters(
      SelectedDateFilterType.DAYBOOK,
      startDate,
      endDate,
      selectedId
    );
    updateDateFilters(
      SelectedDateFilterType.DUE_BY_CUSTOMER,
      startDate,
      endDate,
      selectedId
    );
    updateDateFilters(
      SelectedDateFilterType.DUE_BY_ROUTE,
      startDate,
      endDate,
      selectedId
    );
    updateDateFilters(
      SelectedDateFilterType.TEAM_MEMBER_COLLECTION,
      startDate,
      endDate,
      selectedId
    );
  };

  const getSelectedDay = () => {
    if (!_.isUndefined(date)) {
      return `${moment(date.startDate, 'DD/MM/YYYY').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const lastRefreshedDateTime = useAppSelector(getDayBookLastRefreshedDateTime);
  useEffect(() => {
    dispatch(updateDayBookLastRefreshedDateTime(moment().valueOf()));
  }, []);

  return (
    <LinearGradient
      colors={['#21222B', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <View style={styles.header}>
        <ZonoMoneyHeader />
        <Header
          getDateSelectedId={(dateSelectedId) => {
            getDateFilter(
              dateSelectedId,
              setOpenDatePickerModal,
              updateDaybookFilterInfo,
              openDatePickerModal
            );
          }}
          selectedId={date.type}
          selectedDay={getSelectedDay()}
        />
      </View>
      <View style={styles.detailsContainer}>
        <TimeLine
          getEvents={getEvents}
          workSpaceId={workspace?.id}
          entityTypes={[EntityType.Payment]}
          headerText={'Payment Updates'}
          lastRefreshedDateTime={lastRefreshedDateTime}
          events={events}
        />
        <View style={styles.details}>
          <DaybookSummary
            workspaceId={workspace?.id}
            getDaybookSummary={getDaybookSummary}
          />
          <View style={styles.middileContainer}>
            <DueByCustomer
              workspaceID={workspace?.id}
              DueByCustomerData={DueByCustomerData}
            />
            <Collection
              workSpaceId={workspace?.id}
              CollectionByTeamMemberData={CollectionByTeamMemberData}
            />
          </View>
          <DueByRoute
            workspaceID={workspace?.id}
            DueByRouteData={DueByRouteData}
          />
        </View>
      </View>
      {openDatePickerModal && (
        <DayPickerModal
          openDialog={openDatePickerModal}
          closeDialog={() => setOpenDatePickerModal(false)}
          getDate={(selectedDate) => {
            updateDaybookFilterInfo(selectedDate, selectedDate, 'Select Date');
          }}
        />
      )}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    width: '100%',
    height: '8.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    height: '91%',
    padding: 10,
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    width: '72%',
    paddingLeft: 10,
  },
  middileContainer: {
    height: '40%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
});

const mapDispatchToProps = {
  DueByCustomerData: dayBookOperations.getDueByCustomerSegemnts,
  CollectionByTeamMemberData: dayBookOperations.getCollectionByTeamMembers,
  DueByRouteData: dayBookOperations.getDueByRoute,
  getDaybookSummary: dayBookOperations.getDaybookSummary,
  getEvents: eventsOperations.getEventsFromServer,
  DueByCustomerReport: dayBookOperations.getDueByCustomerReport,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  const workspaceId = user?.workspaceId ?? '';
  //@ts-ignore
  const events = eventsOperations.getAllEventsInWorkspace({ workspaceId });

  return {
    workspace: workspace,
    events: events,
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(Daybook);
