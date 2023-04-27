import { Text, View } from 'react-native';
import React, { useState } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';

import {
  CustomersList,
  ConfigSettingsHeader,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
<<<<<<< HEAD
import {
  Hierarchy
} from '@zonofi/seller-rtk-store'

interface Data {
  id: string;
  customer: string;
=======

interface Data {
  id: string;
  customers: string;
>>>>>>> 70c45a484 (config)
  totalMembers: number;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

<<<<<<< HEAD
interface Selected {
  id: string;
  title: string;
} 

const DummyData: Data[] = [
  {
    id: '1',
    customer: 'sridhar',
=======
const DummyData: Data[] = [
  {
    id: '1',
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '2',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '3',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '4',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '5',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '6',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '7',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '8',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '9',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '10',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '11',
<<<<<<< HEAD
    customer: 'sridhar',
=======
    customers: 'sridhar',
>>>>>>> 70c45a484 (config)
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
<<<<<<< HEAD
  const [selectedData, setSelectedData] = useState<Selected>();

  React.useEffect(() => {
    const filteredData = data.filter((x) =>
      x.customer.toLowerCase().replace(' ', '').includes(searchText)
=======
  const [selectedData, setSelectedData] = useState<Data>();

  React.useEffect(() => {
    const filteredData = data.filter((x) =>
      x.customers.toLowerCase().replace(' ', '').includes(searchText)
>>>>>>> 70c45a484 (config)
    );
    const newData = filterData?.length === 0 ? data : filteredData;
    setData(newData);
  }, [searchText]);

  const onOpenDrawer = (data: Data) => {
    setSelectedId(data.id);
    setOpen(true);
<<<<<<< HEAD
    setSelectedData({id: data?.id, title: data?.customer});
=======
    setSelectedData(data);
>>>>>>> 70c45a484 (config)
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
<<<<<<< HEAD
            hierarchy={Hierarchy.CUSTOMER}
=======
            selectedTab={'customers'}
>>>>>>> 70c45a484 (config)
          />
        </>
      )}
    </LinearGradientCard>
  );
};

export default CustomersScreen;
