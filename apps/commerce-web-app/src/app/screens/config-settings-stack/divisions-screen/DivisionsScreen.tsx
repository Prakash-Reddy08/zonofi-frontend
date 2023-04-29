import { Text, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import {
  useAppSelector,
  useLazyGetDivisionsQuery,
  getPrincipalWorkspaceDetails,
  useLazyGetConfigSummaryQuery,
  Hierarchy,
} from '@zonofi/seller-rtk-store';

import {
  ConfigSettingsHeader,
  DivisionsList,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import moment from 'moment';
import _ from 'lodash';

interface DivisionData {
  id: string;
  division: string;
  totalDivisions: number;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

export const DivisionsScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');
  const filterData = ['filter1', 'filter2', 'filter3'];
  const [fetchDivisions, divisionRes] = useLazyGetDivisionsQuery();
  const [fetchConfigSummary, configSummaryRes] = useLazyGetConfigSummaryQuery();
  const [data, setData] = useState<DivisionData[]>([]);
  const [searchData, setSearchData] = useState<DivisionData[]>([]);
  const [selectedData, setSelectedData] = useState<DivisionData>();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;

  console.log('workspaceId', workspaceId);
  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  React.useEffect(() => {
    if (data) {
      const filteredData = data?.filter((x) =>
        x.division.toLowerCase().replace(' ', '').includes(searchText)
      );
      const newData = filteredData?.length === 0 ? data : filteredData;
      setSearchData(newData);
    }
  }, [searchText]);

  const onOpenDrawer = (data: DivisionData) => {
    setSelectedId(data.id);
    setOpen(true);
    setSelectedData(data);
  };

  const onCloseDrawer = () => {
    setOpen(false);
  };
  useEffect(() => {
    fetchDivisions({ workspaceId: workspaceId });
  }, []);

  useEffect(() => {
    if (divisionRes?.data) {
      const entityIds = divisionRes?.data?.divisions?.map((x) => x?.id);
      fetchConfigSummary({
        entityIds: entityIds?.join(','),
        workspaceId: workspaceId,
        hierarchy: Hierarchy.DIVISION,
      });
      const data = divisionRes.data?.divisions?.map((x) => ({
        id: x.id,
        division: x.name,
        totalDivisions: 157,
        moduleName: '01 Module',
        activeSettings: '05 settings',
        lastUpdated: getSelectedDay(x.updatedDate),
      }));
      setData(data);
    }
  }, [divisionRes?.data]);

  return (
    <LinearGradientCard
      cardStyle={{
        width: '100%',
        height: '100%',
      }}
    >
      {isLoading ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <ConfigSettingsHeader
            title={'Divisions'}
            setSearchText={setSearchText}
            searchText={searchText}
            isSearchOpen={isSearchOpen}
            setIsSearchOpen={setIsSearchOpen}
            isFilterOpen={isFilterOpen}
            setIsFilterOpen={setIsFilterOpen}
            onFilterSelection={setSelectedFilter}
            selectedFilter={selectedFilter}
            filterData={filterData}
          />
          <DivisionsList
            data={searchData?.length > 0 ? searchData : data}
            onOpenDrawer={onOpenDrawer}
          />
          <ConfigSettingsDrawer
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
            selectedTab={'divisions'}
          />
        </>
      )}
    </LinearGradientCard>
  );
};

export default DivisionsScreen;
