import { Text, View } from 'react-native';
import React, { useState } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';

import {
  CustomersList,
  ConfigSettingsHeader,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';

interface Data {
  id: string;
  customers: string;
  totalMembers: number;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

const DummyData: Data[] = [
  {
    id: '1',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '2',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '3',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '4',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '5',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '6',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '7',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '8',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '9',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '10',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '11',
    customers: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
];

export const CustomersScreen: React.FC = () => {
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
    const filteredData = data.filter((x) =>
      x.customers.toLowerCase().replace(' ', '').includes(searchText)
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
            title={'Customers'}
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
          <CustomersList data={data} onOpenDrawer={onOpenDrawer} />
          <ConfigSettingsDrawer
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
            selectedTab={'customers'}
          />
        </>
      )}
    </LinearGradientCard>
  );
};

export default CustomersScreen;
