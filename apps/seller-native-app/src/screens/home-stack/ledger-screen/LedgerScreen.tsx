import { HomeStackNavProps } from '../../../navigation';
import React, { useState } from 'react';
import { GradientView } from '@zonofi/seller-design-system';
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
import { getWorkspace } from '@zonofi/seller-rtk-store';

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
  const [searchView, setSearchView] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(new Map());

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
      <LedgerViewTabs
        listView={listView}
        setListView={setListView}
        viewLast30={viewLast30}
        setViewLast30={setViewLast30}
      />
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
      />
      {listView ? (
        <LedgerListView
          workspaceId={workspaceId}
          partyWorkspaceId={partyWorkspaceId}
          range={dateRange}
          selectedFilter={selectedFilter}
        />
      ) : (
        <LedgerChartView
          workspaceId={workspaceId}
          partyWorkspaceId={partyWorkspaceId}
          range={dateRange}
        />
      )}
      <DatePickerModal
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
        locale={'en'}
      />
    </GradientView>
  );
};
