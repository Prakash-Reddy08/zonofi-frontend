import { Text, View, StyleSheet } from 'react-native';
import React, { useContext, useState } from 'react';
import {
  LoadingSpinner,
  ThemeContext,
  LinearGradientCard,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';

import {
  CustomersList,
  ConfigSettingsHeader,
  ConfigSettingsDrawer,
  ConfigSettingsHeaderProps,
} from '@zonofi/commerce-sales-settings-stack';
import {
  Hierarchy,
  getWorkspaceId,
  useAppSelector,
  useConfigSummaryMutation,
  useLazyGetCustomerListQuery,
  ConfigSummary,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { CustomerFilters } from '@zonofi/seller-components';
import moment from 'moment';
import _ from 'lodash';

interface Data {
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

export const CustomersScreen: React.FC = () => {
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
  const [data, setData] = useState<Data[]>([]);
  const [selectedData, setSelectedData] = useState<Selected>();
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCustomerList, customerListRes] = useLazyGetCustomerListQuery();
  const [fetchConfigSummary, configSummaryRes] = useConfigSummaryMutation();
  const [filters, setFilters] = useState<ConfigSettingsHeaderProps>();

  React.useEffect(() => {
    setFilters({
      title: Hierarchy.CUSTOMER,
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

  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();

  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  React.useEffect(() => {
    if (customerListRes?.data) {
      const data = customerListRes?.data.customers?.map((x) => ({
        id: x.id,
        name: x.companyName,
        noOfModules: '0',
        activeSettings: '0 settings',
        lastUpdated: '-',
      }));
      setData(data);
    }
  }, [customerListRes]);

  const getConfigSummary = (response) => {
    if (response) {
      const entityIds = response?.customers?.map((x) => x?.id);
      fetchConfigSummary({
        entityIds: entityIds,
        workspaceId: workspaceId,
        hierarchy: Hierarchy.CUSTOMER,
      });
    }
  };

  React.useEffect(() => {
    getConfigSummary(customerListRes?.data);
  }, [customerListRes?.data]);

  React.useEffect(() => {
    if (configSummaryRes?.data?.length > 0) {
      const newData = data?.map((y) => {
        const obj: ConfigSummary = configSummaryRes?.data?.filter(
          (x) => y.id === x?.customerId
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
    setIsLoading(true);
    const payloadObj = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      searchKey: searchText,
    };
    fetchCustomerSearchList(payloadObj);
    setIsLoading(false);
  }, [searchText]);

  React.useEffect(() => {
    if (customerSearchListRes?.data) {
      const data = customerSearchListRes?.data.customers?.map((x) => ({
        id: x.id,
        name: x.companyName,
        noOfModules: '0',
        activeSettings: '0 settings',
        lastUpdated: '-',
      }));
      setData(data);
      getConfigSummary(customerSearchListRes?.data);
    }
  }, [customerSearchListRes]);

  const onNextPage = () => {
    setPageNo(pageNo + 1);
  };

  const onPreviousPage = () => {
    setPageNo(pageNo - 1);
  };

  React.useEffect(() => {
    setIsLoading(true);
    const payloadObj = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: 20,
      includeWorkspaceMembers: 1,
      includeCustomerGroupAssignments: 1,
    };
    fetchCustomerList(payloadObj);
    setIsLoading(false);
  }, [pageNo]);

  React.useEffect(() => {
    if (customerListRes?.data) {
      setStartRecord(customerListRes?.data?.startRecord);
      setEndRecord(customerListRes?.data?.endRecord);
      setTotalCount(customerListRes?.data?.totalCount);
    }
  }, [customerListRes?.data]);

  const onOpenDrawer = (data: Data) => {
    setSelectedId(data.id);
    setOpen(true);
    setSelectedData({ id: data?.id, title: data?.name });
  };

  const onCloseDrawer = () => {
    setOpen(false);
    getConfigSummary(customerListRes?.data);
  };
  return (
    <LinearGradient
      style={{ flex: 1 }}
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
    >
      {isLoading ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <ConfigSettingsHeader {...filters} />
          <View
            style={{
              marginLeft: 'auto',
              marginRight: -90,
              height: 10,
              paddingTop: 20,
            }}
          >
            <CustomerFilters
              onNextPage={onNextPage}
              onPreviousPage={onPreviousPage}
              startRecord={startRecord}
              endRecord={endRecord}
              totalRecords={totalCount}
            />
          </View>
          <LinearGradientCard cardStyle={styles.cardStyle}>
            <View style={{ height: '87%' }}>
              <CustomersList data={data} onOpenDrawer={onOpenDrawer} />
            </View>
          </LinearGradientCard>
          <ConfigSettingsDrawer
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
            hierarchy={Hierarchy.CUSTOMER}
          />
        </>
      )}
    </LinearGradient>
  );
};

export default CustomersScreen;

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
