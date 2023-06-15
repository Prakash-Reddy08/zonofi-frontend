import React, { useContext, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';
import Header from './Header';
import { useRoute } from '@react-navigation/native';
import moment from 'moment-timezone';
import Card from './Card';
import { LinearGradientCard, ReactTable, ThemeContext } from '@zonofi/shared';
import {
  getDateFilters,
  useAppSelector,
  getDueByRoutes,
  getOutstandingRouteSummary,
  getOutstandingSummaryOfTeamMember,
} from '@zonofi/seller-rtk-store';
import useDaybookPage from '../DateFilter/custom-hooks/getDaybookScreen';
import DayPickerModal from '../DateFilter/DayPickerModal/DayPickerModal';
import DateRangePickerModal from '../DateFilter/DateRangePickerModal/DateRangePickerModal';
import { updateDateFilters } from '../helpers/helpers';
import CardName from './CardName';

const ViewAll = ({
  columns,
  data,
  title,
  navigation,
  showPagination = false,
  handleDownload,
  noDataMessage,
  isLoading = false,
  ...props
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const dueByRoutes = useAppSelector(getDueByRoutes);
  const outstandingSummaryOfTeamMember = useAppSelector(
    getOutstandingSummaryOfTeamMember
  );
  const outstandingRouteSummary = useAppSelector(getOutstandingRouteSummary);
  const [openDatePickerModal, setOpenDatePickerModal] = useState(false);
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[props.segment];
  const { getDateFilter } = useDaybookPage(date);
  const route = useRoute();
  const isTeamRoute = route?.name === 'teamCollection';
  const isDueByRoute = route?.name === 'dueByRoute';
  const isOutstandingByRoute = route?.name === 'outstandingByRoute';
  const isOutstandingByTeamMember = route?.name === 'outstandingByTeamMember';
  // const showPagination = route?.name === 'dueByCustomerReport';
  const showCards = [
    'teamCollection',
    'dueByCustomerReport',
    'outstandingByTeamMember',
  ].includes(route?.name);
  const updateDaybookFilterInfo = (startDate, endDate, selectedId) => {
    updateDateFilters(props.segment, startDate, endDate, selectedId);
  };
  const getSelectedDay = () => {
    if (!_.isUndefined(date)) {
      return isTeamRoute || isOutstandingByRoute || isOutstandingByTeamMember
        ? `${date.startDate} - ${date.endDate}`
        : `${moment(date.endDate, 'DD/MM/YYYY').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const handlePDF = async () => {
    await handleDownload('PDF');
  };

  const handleCSV = async () => {
    await handleDownload('CSV');
  };
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{padding: 8, paddingTop: 0, height: '100%'}}
    >
      <View style={styles.header}>
        <Header
          title={title}
          getDateSelectedId={(dateSelectedId) => {
            isTeamRoute && props.setDateKey(true);
            showPagination && props.setPageNo(1);
            getDateFilter(
              dateSelectedId,
              setOpenDatePickerModal,
              updateDaybookFilterInfo,
              openDatePickerModal,
              isTeamRoute
            );
          }}
          selectedId={date.type}
          selectedDay={getSelectedDay()}
          startRecord={props.startRecord}
          endRecord={props.endRecord}
          totalCount={props.totalCount}
          lastPage={props.lastPage}
          pageNo={props.pageNo}
          onNextPage={props.onNextPage}
          onPreviousPage={props.onPreviousPage}
          showPagination={showPagination}
          isTeamRoute={isTeamRoute}
          isOutstandingByRoute={isOutstandingByRoute}
          isOutstandingByTeamMember={isOutstandingByTeamMember}
          setDateKey={props.setDateKey}
          handleCSV={handleCSV}
          handlePDF={handlePDF}
          isDownload={props.isDownload}
          disableDownload={data?.length > 0}
        />
      </View>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        {route?.name === 'teamMemberOutstandingSummary' && (
          <View style={styles.summaryCard2}>
            <Card
              title={'Team Members'}
              amount={outstandingSummaryOfTeamMember?.totalTeamMembers ?? 0}
              color={theme.status.default}
            />
            <Card
              title={'Customers'}
              amount={outstandingSummaryOfTeamMember?.totalCustomers ?? 0}
              color={theme.status.accent}
            />
            <Card
              title={'Invoices Due'}
              amount={outstandingSummaryOfTeamMember?.totalDueInvoices ?? 0}
              color={theme.status.neutral}
            />
            <Card
              title={'Amount Due'}
              amount={outstandingSummaryOfTeamMember?.totalDueAmount ?? 0}
              color={theme.status.danger}
            />
          </View>
        )}
      </View>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        {isOutstandingByRoute && (
          <View style={styles.summaryCard2}>
            <CardName
              title={'Route Name'}
              subTitle={outstandingRouteSummary?.summary?.routeName ?? '-'}
              address={''}
              color={theme.status.default}
            />
            {/* <Card
              title={'Team Members'}
              amount={0}
              color={DashboardColors.ZonoNeoBlue}
            /> */}
            <Card
              title={'No of Invoices'}
              amount={outstandingRouteSummary?.totalInvoices ?? 0}
              color={theme.status.success}
            />
            <Card
              title={'Due Amount'}
              amount={
                outstandingRouteSummary?.summary?.totalUnpaidInvoiceAmount ?? 0
              }
              color={theme.status.danger}
            />
          </View>
        )}
      </View>
      {showCards &&
        (isTeamRoute ? (
          <View style={styles.summaryCard}>
            <Card
              title={props?.cardTitle}
              amount={props?.cardAmount}
              color={Colors.zonoNeonGreen}
            />
            <Card
              title={props?.cardTeamMember}
              amount={props?.cardCount}
              color={Colors.zonoMellowYellow}
            />
          </View>
        ) : (
          <View style={styles.summaryCard}>
            <props.SummaryCards />
          </View>
        ))}

      {isDueByRoute && (
        <View style={styles.summaryCard}>
          <Card
            title={'No of Routes'}
            amount={dueByRoutes?.totalRoutes ?? 0}
            color={Colors.zonoWhite}
          />
          <Card
            title={'Customers'}
            amount={dueByRoutes?.totalCustomers ?? 0}
            color={Colors.zonoBrightRed}
          />
          <Card
            title={'Invoices'}
            amount={dueByRoutes?.totalDueInvoices ?? 0}
            color={Colors.zonoMellowYellow}
          />
          <Card
            title={'Due Amount'}
            amount={dueByRoutes?.totalDueAmount ?? 0}
            color={Colors.zonoBrightRed}
          />
        </View>
      )}
         <LinearGradientCard
            cardStyle={{
              marginTop: 0,
              borderRadius: 4,
              flex: 1,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <View
              style={[styles.detailsContainer, { height: showCards ? '72%' : '87%' }]}
            >
              {isLoading ? (
                <>
                  {data?.length > 0 ? (
                    <ReactTable
                      columns={columns}
                      data={data ?? []}
                      isCustomer={false}
                      navigation={navigation}
                      padding={3}
                      overrideStyles={{
                        theadStyles: {
                          width: '98%'
                        }
                      }}
                      headerRowStyle={props.tableHeaderRowStyle ? props.tableHeaderRowStyle : {}}
                    />
                  ) : (
                    <View
                      style={{
                        marginTop: '19%',
                      }}
                    >
                      <Text
                        style={{
                          color: 'gray',
                          fontSize: 18,
                          textAlign: 'center',
                        }}
                      >
                        {noDataMessage}
                      </Text>
                    </View>
                  )}
                </>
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
         </LinearGradientCard>
      {openDatePickerModal &&
        (isTeamRoute || isOutstandingByRoute || isOutstandingByTeamMember ? (
          <DateRangePickerModal
            openDialog={openDatePickerModal}
            closeDialog={() => setOpenDatePickerModal(false)}
            getRangeDates={(fromDate, toDate) => {
              isTeamRoute
                ? props.setDateKey(false)
                : showPagination && props.setPageNo(1);
              updateDaybookFilterInfo(fromDate, toDate, 'Select Date');
            }}
          />
        ) : (
          <DayPickerModal
            openDialog={openDatePickerModal}
            closeDialog={() => setOpenDatePickerModal(false)}
            getDate={(selectedDate) => {
              showPagination && props.setPageNo(1);
              updateDaybookFilterInfo(
                selectedDate,
                selectedDate,
                'Select Date'
              );
            }}
          />
        ))}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '8.75%',
    flexDirection: 'row',
    zIndex: 9999,
  },
  detailsContainer: {
    display: 'flex',
    width: '100%',
    paddingBottom: 10,
  },
  summaryCard: {
    height: '10%',
    minHeight: 95,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryCard2: {
    height: '100%',
    minHeight: 95,
    width: '100%',
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default ViewAll;
