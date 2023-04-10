import { Text, View } from 'react-native';
import React, { useState } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';

import {
  ConfigSettingsHeader,
  DivisionsList,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';

interface Data {
  id: string;
  divisions: string;
  totalDivisions: number;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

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

export const DivisionsScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');
  const filterData = ['filter1', 'filter2', 'filter3'];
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
  };

  const onCloseDrawer = () => {
    setOpen(false);
  };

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
          <DivisionsList data={data} onOpenDrawer={onOpenDrawer} />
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
