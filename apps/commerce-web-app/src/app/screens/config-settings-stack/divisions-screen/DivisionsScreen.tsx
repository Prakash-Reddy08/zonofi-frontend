import { Text, View, StyleSheet } from 'react-native';
import React, { useState, useEffect, useContext } from 'react';
import {
  LoadingSpinner,
  ThemeContext,
  LinearGradientCard,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import {
  useAppSelector,
  useLazyGetDivisionsQuery,
  useConfigSummaryMutation,
  Hierarchy,
  getWorkspaceId,
  ConfigSummary,
} from '@zonofi/seller-rtk-store';

import {
  ConfigSettingsHeader,
  DivisionsList,
  ConfigSettingsDrawer,
  ConfigSettingsHeaderProps,
} from '@zonofi/commerce-sales-settings-stack';
import moment from 'moment';
import _ from 'lodash';
interface DivisionData {
  id: string;
  name: string;
  noOfModules: string;
  activeSettings: string;
  lastUpdated: string;
}

interface Selected {
  id: string;
  title: string;
}

export const DivisionsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');
  const filterData = [];
  const [fetchDivisions, divisionRes] = useLazyGetDivisionsQuery();
  const [fetchConfigSummary, configSummaryRes] = useConfigSummaryMutation();
  const [data, setData] = useState<DivisionData[]>([]);
  const [searchData, setSearchData] = useState<DivisionData[]>([]);
  const [selectedData, setSelectedData] = useState<Selected>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [filters, setFilters] = useState<ConfigSettingsHeaderProps>();

  React.useEffect(() => {
    setFilters({
      title: Hierarchy.DIVISION,
      setSearchText: setSearchText,
      searchText: searchText,
      isSearchOpen: isSearchOpen,
      setIsSearchOpen: setIsSearchOpen,
      isFilterOpen: isFilterOpen,
      setIsFilterOpen: setIsFilterOpen,
      onFilterSelection: setSelectedFilter,
      selectedFilter: selectedFilter,
      filterData: filterData,
    });
  }, [isSearchOpen, isFilterOpen]);

  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  React.useEffect(() => {
    if (data) {
      const filteredData = data?.filter((x) =>
        x.name.toLowerCase().replace(' ', '').includes(searchText)
      );
      const newData = filteredData?.length === 0 ? data : filteredData;
      setSearchData(newData);
    }
  }, [searchText]);

  const onOpenDrawer = (data: DivisionData) => {
    setSelectedId(data.id);
    setOpen(true);
    setSelectedData({ id: data?.id, title: data?.name });
  };

  const onCloseDrawer = () => {
    setOpen(false);
  };
  useEffect(() => {
    setIsLoading(true);
    fetchDivisions({ workspaceId: workspaceId });
    setIsLoading(false);
  }, []);

  React.useEffect(() => {
    if (configSummaryRes?.data?.length > 0) {
      const newData = data?.map((y) => {
        const obj: ConfigSummary = configSummaryRes?.data?.filter(
          (x) => y.id === x?.divisionId
        )[0];
        return {
          ...y,
          activeSettings: obj?.noOfSettings ?? '0',
          lastUpdated: getSelectedDay(obj?.lastUpdatedAt) ?? '-',
          noOfModules: obj?.noOfModule ?? '',
        };
      });
      setData(newData);
    }
  }, [configSummaryRes]);

  useEffect(() => {
    if (divisionRes?.data) {
      const entityIds = divisionRes?.data?.divisions?.map((x) => x?.id);
      fetchConfigSummary({
        entityIds: entityIds,
        workspaceId: workspaceId,
        hierarchy: Hierarchy.DIVISION,
      });
      const data = divisionRes.data?.divisions?.map((x) => ({
        id: x.id,
        name: x.name,
        noOfModules: '0',
        activeSettings: '0 settings',
        lastUpdated: '-',
      }));
      setData(data);
    }
  }, [divisionRes?.data]);

  let data_ = searchData?.length > 0 ? searchData : data;
  if (!data_) {
    data_ = [];
  }

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1 }}
    >
      {isLoading ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <ConfigSettingsHeader {...filters} />
          <LinearGradientCard cardStyle={styles.cardStyle}>
            <View style={{ height: '87%' }}>
              <DivisionsList data={data_} onOpenDrawer={onOpenDrawer} />
            </View>
          </LinearGradientCard>

          <ConfigSettingsDrawer
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
            hierarchy={Hierarchy.DIVISION}
          />
        </>
      )}
    </LinearGradient>
  );
};

export default DivisionsScreen;

const styles = StyleSheet.create({
  cardStyle: {
    flex: 1,
    justifyContent: 'space-between',
    width: '99%',
    height: '98%',
    borderRadius: 10,
    marginHorizontal: 10,
    marginBottom: 10,
    marginTop: 20,
  },
});
