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

import {
  ConfigSettingsHeader,
  WorkspaceList,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import moment from 'moment';
import _ from 'lodash';
interface workspaceData {
  id: string;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

interface Selected {
  id: string;
  title: string;
}

const DummyData: workspaceData[] = [
  {
    id: '1',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '2',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '3',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '4',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '5',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '6',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '7',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '8',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '9',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '10',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
  {
    id: '11',
    moduleName: '01 Module',
    activeSettings: '05 settings',
    lastUpdated: '20 sep, 2022',
  },
];

export const WorkspaceScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');
  const filterData = ['filter1', 'filter2', 'filter3'];
  const [data, setData] = useState<workspaceData[]>([]);
  const [selectedData, setSelectedData] = useState<Selected>();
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
    const filteredData = DummyData.filter((x) =>
      x.moduleName.toLowerCase().replace(' ', '').includes(searchText)
    );
    const newData = filterData?.length === 0 ? data : filteredData;
    setData(newData);
  }, [searchText]);

  const getActiveSetting = (module: string) => {
    const schemaResonse = getSchema({ module: module as ConfigModule });
    const configDetailsRes = getConigDetails({
      workspaceId: workspaceId,
      module: module as ConfigModule,
      rollback: false,
    });
    const workspaceData: workspaceData = {
      id: '',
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
          length = 0
         } 
        workspaceData.activeSettings = `${length} settings`;
      }
    });
    configDetailsRes?.then((x) => {
      workspaceData.id = v4()
      if (x?.data) {
        workspaceData.lastUpdated = getSelectedDay(x?.data.updatedDate)
      }
    })
    return workspaceData
  };

  React.useEffect(() => {
    setIsLoading(true)
    const workspaceData: workspaceData[] = []
    modules.forEach((x) => {
     const data =  getActiveSetting(x)
     workspaceData.push(data)
    });
    setData(workspaceData)
    setIsLoading(false)
  }, [open]);

  React.useEffect(() => {
    fetchConfigSummary({
      hierarchy: Hierarchy.WORKSPACE,
      workspaceId: workspaceId,
    });
  }, []);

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
  );
};

export default WorkspaceScreen;
