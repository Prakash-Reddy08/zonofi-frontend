import React, { useContext, useEffect, useState } from 'react';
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
import { updateDateFilters } from './helpers/helpers';
import { GetStarted } from '../Payments';
import { PaymentsHelpSection } from './PaymentHelpSection/PaymentsHelpSection';
import {
  getDateFilters,
  useAppSelector,
  updateDayBookLastRefreshedDateTime,
  SelectedDateFilterType,
  dispatch,
  getWorkspaceId,
  getKycStatus,
} from '@zonofi/seller-rtk-store';
import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

const Daybook = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.DAYBOOK];
  const { getDateFilter } = useDaybookPage(date);
  const workspaceId = useAppSelector(getWorkspaceId);
  const kycStatus = useAppSelector(getKycStatus);
  const isApproved = kycStatus === 'APPROVED';
  const connectedPOD = useGetConnectedPOD();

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
      endDate,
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

  useEffect(() => {
    dispatch(updateDayBookLastRefreshedDateTime(moment().valueOf()));
  }, []);

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      {isApproved || connectedPOD.pod === 'zono-india'  ? (
        <>
          <View style={styles.header}>
          {connectedPOD.pod === 'zono-india' && <ZonoMoneyHeader />}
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
              workSpaceId={workspaceId}
              headerText={'Payment Updates'}
            />
            <View style={styles.details}>
              <DaybookSummary workspaceId={workspaceId} />
              <View style={styles.middileContainer}>
                <DueByCustomer workspaceID={workspaceId} />
                <Collection workSpaceId={workspaceId} />
              </View>
              <DueByRoute workspaceID={workspaceId} />
            </View>
          </View>
        </>
      ) : (
        <LinearGradientCard cardStyle={styles.cardStyle}>
          <PaymentsHelpSection  />
        </LinearGradientCard>
      )}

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
    height: '7.75%',
    flexDirection: 'row',
    zIndex: 9999,
    width: '98.5%',
    marginTop: 10,
    marginLeft: 10,
    borderRadius: '4px',
  },
  detailsContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    height: '91%',
    padding: 10,
    marginTop: 4,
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
  cardStyle: {
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: 10,
    paddingTop: 20,
    paddingHorizontal: 20,
    width: '98.6%',
    height: '99%',
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
});

export default Daybook;
