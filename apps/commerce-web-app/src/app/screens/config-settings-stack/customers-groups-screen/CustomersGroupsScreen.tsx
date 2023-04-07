import { Text, View} from 'react-native'
import React, {useState} from 'react'
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared'

import {
    CustomersGroupsList,
    ConfigSettingsHeader
} from '@zonofi/commerce-sales-settings-stack'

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
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '2',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '3',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '4',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '5',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '6',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '7',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '8',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '9',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '10',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '11',
    customersGroups: 'ML Traders Group',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  }

]

export const CustomersGroupsScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState('')
  const [data, setData] = useState(DummyData)
  const filterData = ['filter1', 'filter2', 'filter3']

  const onOpenDrawer = (id: string) => {
    setSelectedId(id);
    setOpen(true);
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
            title={'Customers Groups Details'}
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
          <CustomersGroupsList data={data} onOpenDrawer={onOpenDrawer}/>
        </>
      )}
    </LinearGradientCard>
  )
}

export default CustomersGroupsScreen