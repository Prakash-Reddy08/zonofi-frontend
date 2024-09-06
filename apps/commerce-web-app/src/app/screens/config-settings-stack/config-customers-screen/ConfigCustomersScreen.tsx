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
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import {
  Hierarchy,
  getWorkspaceId,
  useAppSelector,
  useConfigSummaryMutation,
  useLazyGetCustomerListQuery,
  ConfigSummary,
  useLazyGetCustomerListSearchQuery,
  getSearchActive,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {isUndefined} from 'lodash';
import { CustomHeader } from '@zonofi/seller-design-system';
import { CustomerSearchCard } from '@zonofi/commerce-customers-stack';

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

export const ConfigCustomersScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const search = useAppSelector(getSearchActive);
  const searchText = useAppSelector(getSearchKey);
  const [data, setData] = useState<Data[]>([]);
  const [pageSize, setPageSize] = useState(20);
  const [selectedData, setSelectedData] = useState<Selected>();
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCustomerList, customerListRes] = useLazyGetCustomerListQuery();
  const [fetchConfigSummary, configSummaryRes] = useConfigSummaryMutation();
  const [showSearchCard, setShowSearchCard] = useState(true);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  React.useEffect(() => {
    if (!search) {
      buildData();
    }
  }, [search]);

  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();

  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const buildData = () => {
    setIsLoading(true);
    const payloadObj = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      includeWorkspaceMembers: 1,
      includeCustomerGroupAssignments: 1,
    };
    fetchCustomerList(payloadObj);
    setIsLoading(false);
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

  const getCustomerSearchList = () => {
    setShowSearchCard(true);
    setIsLoading(true);
    const payloadObj = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      searchKey: searchText,
    };
    fetchCustomerSearchList(payloadObj);
    setIsLoading(false);
  };
  React.useEffect(() => {
    getCustomerSearchList();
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
      getConfigSummary(customerSearchListRes?.data);
    }
  }, [customerSearchListRes]);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <CustomerSearchCard
        companyName={item?.companyName ?? '-'}
        customerCode={item?.distributorCode}
        mobile={item?.phone ?? '-'}
        status={item?.status ?? '-'}
        cityName={item?.cityName ?? '-'}
        isActive={item?.isActive === 1 ? true : false}
      />
    );
  };

  React.useEffect(() => {
    buildData();
  }, [pageNo, pageSize]);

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

  const handleKeyEnter = () => {
    getCustomerSearchList();
    setShowSearchCard(false);
  };

  return (
    <LinearGradient
      style={{ flex: 1 }}
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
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
              <CustomHeader
                left={['heading']}
                right={['search', 'break', 'pagination']}
                heading={{ text: `${Hierarchy.CUSTOMER}s` }}
                search={{
                  searchData: customerSearchListRes?.data?.customers ?? [],
                  renderSearchCard: renderSearchCard,
                  handleKeyEnter: handleKeyEnter,
                  showSearchCard: showSearchCard,
                  placeholderText: 'Search by Customer Name',
                }}
                pagination={{
                  startRecord: startRecord,
                  endRecord: endRecord,
                  totalRecords: totalCount,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(totalCount / pageSize),
                  setPageSize: onSelectPage,
                  pageSize: pageSize,
                }}
              />
            </View>
            <CustomersList data={data} onOpenDrawer={onOpenDrawer} />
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

export default ConfigCustomersScreen;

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
