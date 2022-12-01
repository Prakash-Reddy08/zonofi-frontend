import { HomeStackNavProps } from '../../../navigation';
import React, { useState } from 'react';
import {
  DatePicker,
  GradientView,
  ReactNativeDatePicker,
} from '@zonofi/seller-design-system';
import {
  LedgerBalanceCard,
  LedgerChartView,
  LedgerDatePicker,
  LedgerListView,
  LedgerViewTabs,
} from '@zonofi/seller-home-stack';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getLedgerFilters,
  getLedgerSearchView,
  getWorkspace,
  LedgerList,
  SelectedDateFilterType,
  VoucherType,
} from '@zonofi/seller-rtk-store';

export const LedgerScreen: React.FC<HomeStackNavProps<'LedgerScreen'>> = ({
  route,
}) => {
  const workspaceId = useAppSelector(getWorkspace).id;
  const partyWorkspaceId = route.params.partyWorkspaceId;
  const [openDateRange, setOpenDateRange] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: moment().subtract(29, 'days').toDate(),
    endDate: moment().toDate(),
  });
  const [viewLast30, setViewLast30] = useState(true);
  const [listView, setListView] = useState(true);
  const searchView = useAppSelector(getLedgerSearchView);
  const [page, setPage] = React.useState(1);
  const [list, setList] = useState<LedgerList[]>([]);
  const [fetchData, setFetchData] = React.useState(true);
  const selectedFilter = useAppSelector(getLedgerFilters);

  React.useEffect(() => {
    if (viewLast30) {
      setDateRange({
        startDate: moment().subtract(29, 'days').toDate(),
        endDate: moment().toDate(),
      });
    }
  }, [viewLast30]);

  React.useEffect(() => {
    if (searchView) {
      setListView(true);
    }
  }, [searchView]);

  React.useEffect(() => {
    setPage(1);
    setList([]);
    setFetchData(true);
  }, [listView, dateRange, selectedFilter]);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [openDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  return (
    <GradientView>
      {!searchView && (
        <LedgerViewTabs
          listView={listView}
          setListView={setListView}
          viewLast30={viewLast30}
          setViewLast30={setViewLast30}
        />
      )}
      {!viewLast30 && (
        <LedgerDatePicker
          setOpenDateRange={setOpenDateRange}
          dateRange={dateRange}
        />
      )}
      <LedgerBalanceCard
        workspaceId={workspaceId}
        partyWorkspaceId={partyWorkspaceId}
        range={dateRange}
        listView={listView}
        searchOpen={searchView}
      />
      {listView ? (
        <LedgerListView
          workspaceId={workspaceId}
          partyWorkspaceId={partyWorkspaceId}
          range={dateRange}
          page={page}
          setPage={setPage}
          list={list}
          setList={setList}
          fetchData={fetchData}
          setFetchData={setFetchData}
        />
      ) : (
        <LedgerChartView
          workspaceId={workspaceId}
          partyWorkspaceId={partyWorkspaceId}
          range={dateRange}
          transactionList={list}
        />
      )}
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
      />
      {/* <ReactNativeDatePicker
        variant={'range'}
        openDateRange={openDateRange}
        setOpenDateRange={setOpenDateRange}
        dateRange={dateRange}
        setDateRange={setDateRange}
      /> */}
    </GradientView>
  );
};
