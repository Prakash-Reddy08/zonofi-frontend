import { Text, View, StyleSheet } from 'react-native';
import React, { useContext, useState } from 'react';
import {
  LoadingSpinner,
  ThemeContext,
  LinearGradientCard,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';

import {
  CustomersGroupsList,
  ConfigSettingsHeader,
  ConfigSettingsDrawer,
  ConfigSettingsHeaderProps,
} from '@zonofi/commerce-sales-settings-stack';
import {
  ConfigSummary,
  Hierarchy,
  getWorkspaceId,
  useAppSelector,
  useConfigSummaryMutation,
} from '@zonofi/seller-rtk-store';
import { useLazyGetCustomersGroupsQuery } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { CustomHeader, CustomHeaderProps } from '@zonofi/commerce-design-system';

interface Data {
  id: string;
  customersGroups: string;
  // totalMembers: number;
  noOfModules: string;
  activeSettings: string;
  lastUpdated: string;
}

interface Selected {
  id: string;
  title: string;
}

export const CustomersGroupsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('');
  const [search, setSearch] = useState(false);
  const [startRecord, setStartRecord] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [data, setData] = useState<Data[]>([]);
  const [searchData, setSearchData] = useState<Data[]>([]);
  const [selectedData, setSelectedData] = useState<Selected>();
  const workspaceId = useAppSelector(getWorkspaceId);
  const filterData = [];
  const [fetchConfigSummary, configSummaryRes] = useConfigSummaryMutation();
  const [fetchCustomerGroups, customerGroupsResponse] =
    useLazyGetCustomersGroupsQuery();
  const onOpenDrawer = (data: Data) => {
    setSelectedId(data?.id);
    setOpen(true);
    setSelectedData({ id: data?.id, title: data?.customersGroups });
  };
  const [filters, setFilters] = useState<CustomHeaderProps>();

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
  };

  React.useEffect(() => {
    setFilters({
      heading: Hierarchy.CUSTOMER_GROUPS,
      includeFilter: false,
      includePagination: true,
      includeSearch: true,
      startRecord:startRecord,
      endRecord:endRecord,
      totalRecords:totalCount,
      setPageNo:setPageNo,
      pageNo:pageNo,
      lastPage:Math.ceil(totalCount / pageSize),
      onSelect: onSelectPage,
      searchText: searchText,
      setSearchText: setSearchText,
      handleKeyEnter: handleKeyEnter,
      handleSearch: setSearch,
      // data: customerSearchListRes?.data?.customers ?? [],
      pageDetails: pageSize,
      // renderSearchCard: renderSearchCard,
      // setSearchText: setSearchText,
      // searchText: searchText,
      // isSearchOpen: isSearchOpen,
      // setIsSearchOpen: setIsSearchOpen,
      // isFilterOpen: isFilterOpen,
      // setIsFilterOpen: setIsFilterOpen,
      // onFilterSelection: setSelectedFilter,
      // selectedFilter: selectedFilter,
      // filterData: filterData,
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

  const onCloseDrawer = () => {
    setOpen(false);
  };

  const handleKeyEnter = () => {
    const filteredData = data?.filter((x) =>
      x.customersGroups.toLowerCase().replace(' ', '').includes(searchText)
    );
    const newData = filterData?.length === 0 ? data : filteredData;
    setSearchData(newData);
  };

  React.useEffect(() => {
    const filteredData = data?.filter((x) =>
      x.customersGroups.toLowerCase().replace(' ', '').includes(searchText)
    );
    const newData = filterData?.length === 0 ? data : filteredData;
    setSearchData(newData);
  }, [searchText]);

  const getCustomerGroups = () => {
    setIsLoading(true);
    fetchCustomerGroups({
      workspaceId: workspaceId,
      hierarchy: 'route',
    });
    setIsLoading(false);
  }

  React.useEffect(() => {
    getCustomerGroups()
  }, []);

  React.useEffect(() => {
    if (!search) {
      setSearchText('');
      getCustomerGroups();
    }
  }, [search]);

  React.useEffect(() => {
    if (configSummaryRes?.data?.length > 0) {
      const newData = data?.map((y) => {
        const obj: ConfigSummary = configSummaryRes?.data?.filter(
          (x) => y.id === x?.customerGroupId
        )[0];
        return {
          ...y,
          activeSettings: obj?.noOfSettings ?? '0',
          lastUpdated: getSelectedDay(obj?.lastUpdatedAt) ?? '-',
          noOfModules: obj?.noOfModule ?? '0',
        };
      });
      setData(newData);
    }
  }, [configSummaryRes]);

  React.useEffect(() => {
    if (customerGroupsResponse?.data) {
      const entityIds = customerGroupsResponse?.data?.map(
        (x) => x?.customerGroupId
      );
      fetchConfigSummary({
        entityIds: entityIds,
        workspaceId: workspaceId,
        hierarchy: Hierarchy.DIVISION,
      });
      const data = customerGroupsResponse?.data?.map((x) => ({
        id: x.customerGroupId,
        customersGroups: x.customerGroupName,
        noOfModules: '0',
        activeSettings: '0 settings',
        lastUpdated: '-',
      }));
      setData(data);
    }
  }, [customerGroupsResponse]);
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
         
          {/* <ConfigSettingsHeader {...filters} /> */}
          <LinearGradientCard cardStyle={styles.cardStyle}>
            <View style={{ height: '93%' }}>
              <CustomHeader {...filters} />
              <CustomersGroupsList data={data_} onOpenDrawer={onOpenDrawer} />
            </View>
          </LinearGradientCard>
          <ConfigSettingsDrawer

            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
            hierarchy={Hierarchy.CUSTOMER_GROUPS}
          />
        </>
      )}
    </LinearGradient>
  );
};

export default CustomersGroupsScreen;

const styles = StyleSheet.create({
  cardStyle: {
    flex: 1,
    justifyContent: 'space-between',
    width: '99%',
    height: '98%',
    borderRadius: 10,
    marginHorizontal: 10,
    marginBottom: 10,
    marginTop: 10,
  },
});