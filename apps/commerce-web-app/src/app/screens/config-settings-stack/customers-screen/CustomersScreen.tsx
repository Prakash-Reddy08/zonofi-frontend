import { Text, View} from 'react-native'
import React, {useState} from 'react'
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared'

import {
  CustomersList,
  ConfigSettingsHeader
} from '@zonofi/commerce-sales-settings-stack'

export const CustomersScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState('')
  const filterData = ['filter1', 'filter2', 'filter3']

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
            title={'Customers Details'}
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
          <CustomersList customersList={[]} />
        </>
      )}
    </LinearGradientCard>
  )
}

export default CustomersScreen