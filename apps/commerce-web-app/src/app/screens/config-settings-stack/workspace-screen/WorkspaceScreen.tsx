import { Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import { v4 } from 'uuid';

import {
  useAppSelector,
  useConfigSummaryMutation,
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
  const [filteredData, setFilteredData] = useState<workspaceData[]>([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchConfigSummary, configSummaryRes] = useConfigSummaryMutation();
  const [getConigDetails, getConfigDetailsRes] = useLazyGetConfigDetailsQuery();
  const [getSchema, schemaResonse] = useLazyGetConfigSchemaQuery();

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
    const filteredData = data
      .slice(0, 5)
      .filter((x) =>
        x.moduleName.toLowerCase().replace(' ', '').includes(searchText)
      );
    const newData = filterData?.length === 0 ? data : filteredData;
    setFilteredData(newData);
  }, [searchText]);

  const getActiveSetting = (module: string, activeSettings) => {

    const workspaceData: workspaceData = {
      id: v4(),
      moduleName: module,
      activeSettings: `${activeSettings ?? 0 } settings`,
      lastUpdated: '-',
    };
    const configDetailsRes = getConigDetails({
      workspaceId: workspaceId,
      module: module as ConfigModule,
      rollback: false,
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
    getSchema({});
  },[])

  React.useEffect(() => {
    
    if (schemaResonse?.data) {
      let workspaceData: workspaceData[] = [];
      schemaResonse?.data?.forEach((x) => {
        const workspace = getActiveSetting(x.module, Object.keys(x).length - 1 )
        workspaceData = [...workspaceData, workspace]
      })
      setData(workspaceData);
      setIsLoading(false);
    }
  }, [schemaResonse]);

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
            title={Hierarchy.WORKSPACE}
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
          <WorkspaceList
            data={
              filteredData?.length > 0
                ? filteredData
                : data
            }
            onOpenDrawer={onOpenDrawer}
          />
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
