import { Text, View} from 'react-native'
import React, {useState} from 'react'
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared'
  
import {
  useAppSelector,
  useLazyGetConfigSummaryQuery,
  Hierarchy,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';

import {
  ConfigSettingsHeader,
  WorkspaceList,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack'
interface Data {
  id: string;
  workspace: string;
  totalMembers: number;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

interface Selected {
  id: string;
  title: string;
} 

const DummyData: Data[] = [
  {
    id: '1',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '2',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '3',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '4',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '5',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '6',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '7',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '8',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '9',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '10',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '11',
    workspace: 'sridhar',
    totalMembers: 234,
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  }
]

export const WorkspaceScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState('')
  const filterData = ['filter1', 'filter2', 'filter3']
  const [data, setData] = useState(DummyData)
  const [selectedData, setSelectedData] = useState<Selected>()
  const workspaceId = useAppSelector(getWorkspaceId)
  const [fetchConfigSummary, configSummaryRes] = useLazyGetConfigSummaryQuery();

  const onOpenDrawer = (data: Data) => {
    setSelectedId(data.id);
    setOpen(true);
    setSelectedData({id: data?.id, title: data?.workspace})
  };

  const onCloseDrawer = () => {
    setOpen(false);
  }

  React.useEffect(() => {
    const filteredData = DummyData.filter((x) => 
    x.workspace.toLowerCase().replace(' ','').includes(searchText))
    const newData = filterData?.length === 0 ? data : filteredData
    setData(newData)
  },[searchText])

  React.useEffect(() => {
      fetchConfigSummary({
        hierarchy: Hierarchy.WORKSPACE,
        workspaceId: workspaceId,
      });
      
  },[]);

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
            title={'Workspace'}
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
          <WorkspaceList data={data} onOpenDrawer={onOpenDrawer} />
          <ConfigSettingsDrawer 
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
            hierarchy={Hierarchy.WORKSPACE}
          />
        </>
      )}
    </LinearGradientCard>
  )
}

export default WorkspaceScreen