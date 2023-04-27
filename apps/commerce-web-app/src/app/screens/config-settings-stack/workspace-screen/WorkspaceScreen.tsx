<<<<<<< HEAD
import { Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import { v4 } from 'uuid';

import {
  useAppSelector,
  useLazyGetConfigSummaryQuery,
  Hierarchy,
  getWorkspaceId,
  useLazyGetConfigSchemaQuery,
  useLazyGetConfigDetailsQuery,
  ConfigModule,
} from '@zonofi/seller-rtk-store';
=======
import { Text, View} from 'react-native'
import React, {useState} from 'react'
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared'
>>>>>>> 70c45a484 (config)

import {
  ConfigSettingsHeader,
  WorkspaceList,
  ConfigSettingsDrawer,
<<<<<<< HEAD
} from '@zonofi/commerce-sales-settings-stack';
import moment from 'moment';
import _ from 'lodash';
interface workspaceData {
  id: string;
=======
} from '@zonofi/commerce-sales-settings-stack'
interface Data {
  id: string;
  workspace: string;
  totalMembers: number;
>>>>>>> 70c45a484 (config)
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

<<<<<<< HEAD
interface Selected {
  id: string;
  title: string;
}

let workspaceData: workspaceData[] = [];
=======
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
>>>>>>> 70c45a484 (config)

export const WorkspaceScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
<<<<<<< HEAD
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');
  const filterData = ['filter1', 'filter2', 'filter3'];
  const [data, setData] = useState<workspaceData[]>([]);
  const [selectedData, setSelectedData] = useState<Selected>();
  const [filteredData, setFilteredData] = useState<workspaceData[]>([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchConfigSummary, configSummaryRes] = useLazyGetConfigSummaryQuery();
  const [getConigDetails] = useLazyGetConfigDetailsQuery();
  const [getSchema] = useLazyGetConfigSchemaQuery();

  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const onOpenDrawer = (data: workspaceData) => {
    setSelectedId(data.id);
    setOpen(true);
    setSelectedData({ id: data?.id, title: data?.moduleName });
  };
  const modules = [
    ConfigModule.ORDER,
    ConfigModule.CATALOGUE,
    ConfigModule.CUSTOMER,
    ConfigModule.PROMOTIONS,
    ConfigModule.INVOICE,
    ConfigModule.TAX,
  ];

  const onCloseDrawer = () => {
    setOpen(false);
  };

  React.useEffect(() => {
    const filteredData = workspaceData
      .slice(0, 5)
      .filter((x) =>
        x.moduleName.toLowerCase().replace(' ', '').includes(searchText)
      );
    const newData = filterData?.length === 0 ? data : filteredData;
    setFilteredData(newData);
  }, [searchText]);

  const getActiveSetting = (module: string) => {
    const schemaResonse = getSchema({ module: module as ConfigModule });
    const configDetailsRes = getConigDetails({
      workspaceId: workspaceId,
      module: module as ConfigModule,
      rollback: false,
    });
    const workspaceData: workspaceData = {
      id: v4(),
      moduleName: module,
      activeSettings: '0 settings',
      lastUpdated: '-',
    };

    schemaResonse?.then((x) => {
      if (x?.data) {
        let length =
          Object.keys(x?.data)?.length >= 10
            ? Object.keys(x?.data)?.length
            : `0${Object.keys(x?.data)?.length}`;
        if (length === `00`) {
          length = 0;
        }
        workspaceData.activeSettings = `${length} settings`;
      }
    });
    configDetailsRes?.then((x) => {
      if (x?.data) {
        workspaceData.lastUpdated = getSelectedDay(x?.data.updatedDate);
      }
    });
    return workspaceData;
  };

  React.useEffect(() => {
    setIsLoading(true);
    modules.forEach((x) => {
      const data = getActiveSetting(x);
      workspaceData = [...workspaceData, data];
    });
    setData(workspaceData);
    setIsLoading(false);
  }, [configSummaryRes]);

  React.useEffect(() => {
    fetchConfigSummary({
      hierarchy: Hierarchy.WORKSPACE,
      workspaceId: workspaceId,
    });
  }, []);
=======
  const [isLoading, setIsLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState('')
  const filterData = ['filter1', 'filter2', 'filter3']
  const [data, setData] = useState(DummyData)
  const [selectedData, setSelectedData] = useState<Data>()

  const onOpenDrawer = (data: Data) => {
    setSelectedId(data.id);
    setOpen(true);
    setSelectedData(data)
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
<<<<<<< HEAD
          <ConfigSettingsHeader
=======
          <ConfigSettingsHeader 
>>>>>>> 70c45a484 (config)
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
<<<<<<< HEAD
          <WorkspaceList
            data={
              filteredData?.length > 0
                ? filteredData
                : workspaceData.slice(0, 5)
            }
            onOpenDrawer={onOpenDrawer}
          />
          <ConfigSettingsDrawer
=======
          <WorkspaceList data={data} onOpenDrawer={onOpenDrawer} />
          <ConfigSettingsDrawer 
>>>>>>> 70c45a484 (config)
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
<<<<<<< HEAD
            hierarchy={Hierarchy.WORKSPACE}
=======
            selectedTab={'workspace'}
>>>>>>> 70c45a484 (config)
          />
        </>
      )}
    </LinearGradientCard>
<<<<<<< HEAD
  );
};

export default WorkspaceScreen;
=======
  )
}

export default WorkspaceScreen
>>>>>>> 70c45a484 (config)
