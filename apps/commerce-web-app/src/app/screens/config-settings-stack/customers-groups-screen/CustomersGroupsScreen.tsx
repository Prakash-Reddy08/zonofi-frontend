import { Text, View } from 'react-native';
import React, { useState } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';

import {
  CustomersGroupsList,
  ConfigSettingsHeader,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
<<<<<<< HEAD
import {
  Hierarchy
} from '@zonofi/seller-rtk-store'
=======
>>>>>>> 70c45a484 (config)

interface Data {
  id: string;
  customersGroups: string;
  totalMembers: number;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

const DummyData: Data[] = [
  {
    id: '1',
    customersGroups: 'Sri Karilali Amman Agency',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '2',
    customersGroups: 'Enterprises Banjarahills',
    totalMembers: 134,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '3',
    customersGroups: 'ML Traders Group',
    totalMembers: 344,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '4',
    customersGroups: 'Kanha Motors',
    totalMembers: 544,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '5',
    customersGroups: 'Banjarahills Group',
    totalMembers: 34,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '6',
    customersGroups: '20180-248B01',
    totalMembers: 980,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '7',
    customersGroups: 'Group of ML Traders',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '8',
    customersGroups: 'AK Enterprises',
    totalMembers: 344,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '9',
    customersGroups: 'RR Enterprises',
    totalMembers: 125,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '10',
    customersGroups: 'ML Traders',
    totalMembers: 84,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '11',
    customersGroups: 'RK Traders',
    totalMembers: 114,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
];
<<<<<<< HEAD
interface Selected {
  id: string;
  title: string;
} 
=======
>>>>>>> 70c45a484 (config)

export const CustomersGroupsScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');
  const [data, setData] = useState(DummyData);
<<<<<<< HEAD
  const [selectedData, setSelectedData] = useState<Selected>();
=======
  const [selectedData, setSelectedData] = useState<Data>();
>>>>>>> 70c45a484 (config)
  const filterData = ['filter1', 'filter2', 'filter3'];

  const onOpenDrawer = (data: Data) => {
    setSelectedId(data?.id);
    setOpen(true);
<<<<<<< HEAD
    setSelectedData({id: data?.id, title: data?.customersGroups});
=======
    setSelectedData(data);
>>>>>>> 70c45a484 (config)
  };

  const onCloseDrawer = () => {
    setOpen(false);
  };

  React.useEffect(() => {
    const filteredData = DummyData.filter((x) =>
      x.customersGroups.toLowerCase().replace(' ', '').includes(searchText)
    );
    const newData = filterData?.length === 0 ? data : filteredData;
    setData(newData);
  }, [searchText]);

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
            title={'Customers Groups'}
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
          <CustomersGroupsList data={data} onOpenDrawer={onOpenDrawer} />
          <ConfigSettingsDrawer
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
<<<<<<< HEAD
            hierarchy={Hierarchy.CUSTOMER_GROUPS}
=======
            selectedTab={'customersGroups'}
>>>>>>> 70c45a484 (config)
          />
        </>
      )}
    </LinearGradientCard>
  );
};

export default CustomersGroupsScreen;
