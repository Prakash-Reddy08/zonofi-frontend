import React, { useContext, useState } from 'react';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import {
  useAppSelector,
  useLazyListOrdersQuery,
  getPrincipalWorkspaceDetails,
  getPaginationKey,
  dispatch,
  updatePaginationKey,
} from '@zonofi/seller-rtk-store';
import {
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import { View } from 'react-native';
import { CustomHeader } from '@zonofi/commerce-design-system';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import {
  OrdersList,
  PoOrdersList,
  SummaryCardHeader,
} from '@zonofi/commerce-masters-stack';

export const OrderScreen: React.FC = () => {
  const navigate = useNavigate();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [openCalender, setOpenCalender] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey);
  const [pageDetails, setPageSize] = useState(pagination);
  const [fetch, response] = useLazyListOrdersQuery();
  const [filters, setFilters] = useState<string[]>([]);
  const [searchText, setSearchText] = useState('');

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
  };

  React.useEffect(() => {
    //Incase of principal login customerWorkspaceId will be empty
    if (selectedPrincipal.sellerId) {
      fetch({
        customerWorksapceId: selectedPrincipal.customerId,
        sellerWorkspaceId: selectedPrincipal.sellerId,
        transactionType: selectedPrincipal.type,
        pageNo: pageNo,
        pageSize: pageDetails,
        sortBy: '',
        sortDirection: '',
        includeSummary: true,
        startDate: moment(dateSelectionRange?.startDate.toString()).format(
          'YYYY-MM-DD'
        ),
        endDate: moment(dateSelectionRange?.endDate.toString()).format(
          'YYYY-MM-DD'
        ),
        searchKeyword: searchText,
        filter:
          filters.length > 0
            ? JSON.stringify({
                status: filters,
              })
            : '',
      });
    }
  }, [
    selectedPrincipal,
    dateSelectionRange?.startDate,
    dateSelectionRange?.endDate,
    pageNo,
    filters,
    searchText,
    pageDetails,
  ]);

  const tabs = [
    {
      id: 0,
      name: 'Orders',
    },
    {
      id: 1,
      name: 'Track PO',
    },
  ];
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.5%', width: '100%' }}
    >
      <SummaryCardHeader
        heading={'Orders'}
        totalOrders={'142'}
        totalOrderValue={'₹ 48,92,834.00'}
        totalAmountSaved={'₹ 5,34,483.00'}
        totalInvoiceValue={'₹ 30,00,000.00'}
        totalInvoiceQty={'99,932'}
      />
      <LinearGradientCard
        cardStyle={{
          margin: 8,
          marginTop: 0,
          borderRadius: 4,
          flex: 1,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
        }}
      >
        <CustomHeader
          heading={''}
          includeFilter={true}
          includePagination={true}
          includeSearch={true}
          includeTabs={true}
          includeCalendar={true}
          startRecord={response?.data?.startRecord ?? 0}
          endRecord={response?.data?.endRecord ?? 0}
          totalRecords={response?.data?.totalRecords ?? 0}
          setPageNo={setPageNo}
          pageNo={pageNo}
          lastPage={Math.ceil(response?.data?.totalRecords / pageDetails)}
          listInputItemOptions={[]}
          onSelect={onSelectPage}
          searchText={searchText}
          setSearchText={setSearchText}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
          tabContent={tabs}
          dateSelectionRange={dateSelectionRange}
          setDateSelectionRange={setDateSelectionRange}
          isOpen={openCalender}
          setIsOpen={setOpenCalender}
          isShowSearchCard={true}
        />
        {response?.isFetching ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            {selectedTab === 0 ? (
              <View style={{ zIndex: -1 }}>
                <OrdersList navigate={navigate} />
              </View>
            ) : (
              <View style={{ zIndex: -1 }}>
                <PoOrdersList navigate={navigate} />
              </View>
            )}
          </>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
