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
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import {
  ConfigSummary,
  Hierarchy,
  getSearchActive,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useConfigSummaryMutation,
} from '@zonofi/seller-rtk-store';
import { useLazyGetCustomersGroupsQuery } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { CustomHeader, CustomHeaderProps } from '@zonofi/seller-design-system';

interface Data {
  id: string;
  customersGroups: string;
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
  const searchText = useAppSelector(getSearchKey);
  const search = useAppSelector(getSearchActive);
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

  React.useEffect(() => {
    setFilters({
      left: ['heading'],
      right: ['search'],
      heading: { text: 'Customer Groups' },
      search: {
        handleKeyEnter: handleKeyEnter,
      },
    });
  }, []);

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
    const newData = filteredData?.length === 0 ? data : filteredData;
    setSearchData(newData);
  }, [searchText]);

  const getCustomerGroups = () => {
    setIsLoading(true);
    fetchCustomerGroups({
      workspaceId: workspaceId,
      hierarchy: 'route',
    });
    setIsLoading(false);
  };

  React.useEffect(() => {
    getCustomerGroups();
  }, []);

  React.useEffect(() => {
    if (!search) {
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
        <View
          // @ts-ignore
          style={{ height: '100vh' }}
        >
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <LinearGradientCard cardStyle={styles.cardStyle}>
            <View style={{ paddingHorizontal: 20 }}>
              <CustomHeader {...filters} />
            </View>
            <CustomersGroupsList data={data_} onOpenDrawer={onOpenDrawer} />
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

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  cardStyle: {
    marginLeft: 10,
    marginTop: 10,
    paddingHorizontal: 20,
    width: '98.6%',
    height: '99%',
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
});
