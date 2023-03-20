import { Text, View} from 'react-native'
import React, {useState} from 'react'
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared'

import {
  ConfigSettingsDrawer, 
  ConfigSettingsCatalogue
} from '@zonofi/commerce-sales-settings-stack'

export const ConfigSettingsCatalogueScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [selectedTab, setSelectedTab ] = useState('')
  const [selectedWorkspace, setSelectedWorkspace] = useState({})
  const [selectedDivison, setSelectedDivison] = useState({})
  const [selectedCustomerGroup, setSelectedCustomerGroup] = useState({})
  const [selectedCustomer, setSelectedCustomer] = useState({})

  const catalogueListItemObj = () => {
    switch (selectedTab) {
      case 'workspace':
        return selectedWorkspace
      case 'divison':
        return selectedDivison
      case 'customersGroups':
        return selectedCustomerGroup   
        case 'customers':
          return selectedCustomer   
      default:
          return {}  
    }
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
        <ConfigSettingsDrawer 
          upadateDetails={(v) => {
            setSelectedTab(v.selectedTab)
            setSelectedCustomer(v.selectedCustomer)
            setSelectedCustomerGroup(v.selectedCustomerGroup)
            setSelectedDivison(v.selectedDivison)
            setSelectedWorkspace(v.selectedWorkspace)
            }}
        />
        <ConfigSettingsCatalogue 
          selectedTab={selectedTab}
          catalogueListItemObj={catalogueListItemObj()}
        />
        </>
      )}
    </LinearGradientCard>
  )
}

export default ConfigSettingsCatalogueScreen