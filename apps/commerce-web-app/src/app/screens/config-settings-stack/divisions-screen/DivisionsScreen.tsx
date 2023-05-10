import { Text, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import {
  useAppSelector,
  useLazyGetDivisionsQuery,
  useLazyGetConfigSummaryQuery,
  Hierarchy,
  getWorkspaceId,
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

interface Selected {
  id: string;
  title: string;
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
  const [selectedData, setSelectedData] = useState<Selected>();
  const workspaceId = useAppSelector(getWorkspaceId)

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
    setSelectedData({id: data?.id, title: data?.division});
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
      // if (configSummaryRes?.data) {
      //   configSummaryRes?.data?.map(x => {
          
      //   },[])
      // }
      setData(data);
    }

  }, [divisionRes?.data]);
  let data_ = searchData?.length > 0 ? searchData : data
  if (!data_) {
    data_ = []
  }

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
            title={Hierarchy.DIVISION}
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
          <View style={{height: '87%'}}>
            <DivisionsList
              data={data_}
              onOpenDrawer={onOpenDrawer}
            />
          </View>
          <ConfigSettingsDrawer
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
            hierarchy={Hierarchy.DIVISION}
          />
        </>
      )}
    </LinearGradientCard>
  );
};

export default DivisionsScreen;
