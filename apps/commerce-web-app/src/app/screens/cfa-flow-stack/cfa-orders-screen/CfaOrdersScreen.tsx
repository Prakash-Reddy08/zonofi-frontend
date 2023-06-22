import {
  CreateOrderDropdown,
  OrderSearchCard,
  OrdersList,
} from '@zonofi/commerce-masters-stack';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { View, Text } from 'react-native';
import { ROUTES } from '../../../navigation';
import { CustomHeader } from '@zonofi/commerce-design-system';
import { useLazyListOrdersQuery } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { AppliedSmartFilterView } from '@zonofi/seller-utilities';

export const CfaOrdersScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [fetch, response] = useLazyListOrdersQuery();

  const [selectedTab, setSelectedTab] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [openCalender, setOpenCalender] = useState(false);
  const [unfilteredColumns, setUnfilteredColumns] = React.useState(undefined);

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <OrderSearchCard
        id={item?.id}
        date={moment(item?.documentDate).format('DD/MM/YYYY')}
        poNo={item?.poFile?.map((x) => x?.poNo)}
        status={item?.status}
        coNo={'-'}
        skuCount={item?.orderLine?.data}
        orderedAmt={item?.total}
        invoiceNo={'-'}
        invoiceAmt={'-'}
        enableDivider={true}
        handleNavigate={(id: number) => {}}
      />
    );
  };

  const tabs = ['All', 'Waiting For Confirmation (5)'];

  return (
    <View
      style={{
        borderRadius: 4,
        overflow: 'hidden',
        flex: 1,
        marginHorizontal: 8,
        padding: 8,
        paddingTop: 0,
        height: '100%',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 24,
            color: theme.text.primary,
          }}
        >
          Orders
        </Text>
        <CreateOrderDropdown
          uploadOrderFilePath={ROUTES.CFA_CREATE_ORDER_MAPPING}
          isCfa={true}
        />
      </View>
      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          flex: 1,
        }}
      >
        <CustomHeader
          left={['tabs']}
          right={[
            'search',
            'filter',
            'columns',
            'calendar',
            'break',
            'pagination',
          ]}
          filter={{ listInputItemOptions: [], stringInputItemOptions: [] }}
          pagination={{
            startRecord: response?.data?.startRecord ?? 0,
            endRecord: response?.data?.endRecord ?? 0,
            totalRecords: response?.data?.totalRecords ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(response?.data?.totalRecords / pageSize),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
          tabs={{
            setSelectedTab: setSelectedTab,
            selectedTab: selectedTab,
            tabContent: tabs,
          }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
          columnsFilter={{
            columns: unfilteredColumns,
            setColumns: setUnfilteredColumns,
          }}
          search={{
            renderSearchCard: renderSearchCard,
            searchData: response?.data?.order,
            handleKeyEnter: () => {},
          }}
        />
        <AppliedSmartFilterView />
        {response?.isFetching ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <View style={{ zIndex: -1 }}>
            <OrdersList calculatedWidth={''} columns={[]} data={[]} />
          </View>
        )}
      </LinearGradientCard>
    </View>
  );
};
