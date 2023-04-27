import { Text, View } from 'react-native';
<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import {
  useAppSelector,
  useLazyGetDivisionsQuery,
  useLazyGetConfigSummaryQuery,
  Hierarchy,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
=======
import React, { useState } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
>>>>>>> 70c45a484 (config)

import {
  ConfigSettingsHeader,
  DivisionsList,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
<<<<<<< HEAD
import moment from 'moment';
import _ from 'lodash';
interface DivisionData {
  id: string;
  division: string;
=======

interface Data {
  id: string;
  divisions: string;
>>>>>>> 70c45a484 (config)
  totalDivisions: number;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

<<<<<<< HEAD
interface Selected {
  id: string;
  title: string;
} 
=======
const DummyData: Data[] = [
  {
    id: '1',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '2',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '3',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '4',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '5',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '6',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '7',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '8',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '9',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '10',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '11',
    divisions: 'stationary',
    totalDivisions: 157,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
];
>>>>>>> 70c45a484 (config)

export const DivisionsScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');
  const filterData = ['filter1', 'filter2', 'filter3'];
<<<<<<< HEAD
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
=======
  const [data, setData] = useState(DummyData);
  const [selectedData, setSelectedData] = useState<Data>();

  React.useEffect(() => {
    const filteredData = DummyData.filter((x) =>
      x.divisions.toLowerCase().replace(' ', '').includes(searchText)
    );
    const newData = filterData?.length === 0 ? data : filteredData;
    setData(newData);
  }, [searchText]);

  const onOpenDrawer = (data: Data) => {
    setSelectedId(data.id);
    setOpen(true);
    setSelectedData(data);
>>>>>>> 70c45a484 (config)
  };

  const onCloseDrawer = () => {
    setOpen(false);
  };
<<<<<<< HEAD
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
=======
>>>>>>> 70c45a484 (config)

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
<<<<<<< HEAD
          <DivisionsList
            data={data_}
            onOpenDrawer={onOpenDrawer}
          />
=======
          <DivisionsList data={data} onOpenDrawer={onOpenDrawer} />
>>>>>>> 70c45a484 (config)
          <ConfigSettingsDrawer
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
<<<<<<< HEAD
            hierarchy={Hierarchy.DIVISION}
=======
            selectedTab={'divisions'}
>>>>>>> 70c45a484 (config)
          />
        </>
      )}
    </LinearGradientCard>
  );
};

export default DivisionsScreen;
