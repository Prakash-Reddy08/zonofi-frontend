import React, { useCallback, useEffect, useState } from 'react';
import { DateRangeInString } from '../types';
import { usePagination } from '../helpers';
import {
  Invoice,
  getAppliedFilters,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useAppSelector,
  ListInputItemOptions,
  getSelectedFilterIds,
  useLazyGetInvoiceListQuery,
  updateSelectedInvoiceStatus,
  dispatch,
  getSelectedInvoiceStatus,
  clearAppliedFilter,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { colors, globalStyles } from '../styles';
import {
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  View,
} from 'react-native';
import { InvoiceInfoCard } from './invoice-info-card';
import { EmptyStateView, ListShimmerLoader, Text } from '../common';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';
import { ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../constants';
import { useNavigation } from '@react-navigation/native';

interface InvoiceViewProps {
  dateRange: DateRangeInString;
  paddingTop?: number;
  screen?: string;
}

export const InvoiceView: React.FC<InvoiceViewProps> = ({
  paddingTop = 0,
  dateRange,
  screen = '',
}) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const navigation = useNavigation();
  const { paginate, config, pageNo, nextPage, resetPageNo } = usePagination();
  const [loading, setLoading] = useState(false);
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchInvoice, fetchInvoiceResponse] = useLazyGetInvoiceListQuery();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>(undefined);
  const sortField = appliedFilters?.sortField;

  const selectedInvoiceStatus = useAppSelector(getSelectedInvoiceStatus);

  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);

  const invoiceStatusTypes = [
    { id: '', value: 'All' },
    { id: 'PD', value: 'Paid' },
    {
      id: 'P',
      value: 'Pending',
    },
    {
      id: 'PP',
      value: 'Partially paid',
    },
    {
      id: 'C',
      value: 'Cancelled',
    },
    {
      id: 'OD',
      value: 'Over Due',
    },
    {
      id: 'UD',
      value: 'Un Paid',
    },
  ];

  useEffect(() => {
    setLoading(true);
    const inviteIdFilter = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.cfaPrincipalCustomers
    );
    const invoiceStatusFilterId = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.invoiceStatus
    )?.[0];

    fetchInvoiceList(
      selectedInvoiceStatus.id || invoiceStatusFilterId,
      inviteIdFilter
    );
  }, [dateRange, appliedFilters, pageNo, selectedInvoiceStatus]);

  const fetchInvoiceList = (
    invoiceStatusFilter: string,
    inviteIdFilter: string | any[]
  ) => {
    fetchInvoice({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      invoiceStatus: invoiceStatusFilter ? invoiceStatusFilter : '',
      inviteId: inviteIdFilter?.[0] || selectedPrincipal?.inviteId || '',
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      pageNo: pageNo,
      pageSize: 20,
      sortBy: sortField?.field ? sortField?.field : 'createdDate',
      sortDirection:
        sortField.direction && sortField?.field ? sortField?.direction : 'DESC',
      dispatchFilter: isEmpty(invoiceStatusFilter) && isEmpty(inviteIdFilter),
    }).then(() => {
      setLoading(false);
    });
  };

  useEffect(() => {
    resetPageNo();
  }, [dateRange, appliedFilters]);

  useEffect(() => {
    paginate(
      fetchInvoiceResponse,
      fetchInvoiceResponse?.data?.invoices,
      () => {}
    );
  }, [fetchInvoiceResponse]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      !fetchInvoiceResponse.isFetching &&
      fetchInvoiceResponse?.data?.invoices
    ) {
      const currentPageNo = fetchInvoiceResponse?.originalArgs?.pageNo;

      setInvoiceList((prevData) => {
        if (currentPageNo === 1) {
          return fetchInvoiceResponse?.data?.invoices ?? [];
        } else {
          if (currentPageNo !== lastPageNo) {
            return [
              ...prevData,
              ...(fetchInvoiceResponse?.data?.invoices ?? []),
            ];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [fetchInvoiceResponse, appliedFilters, config]);

  const handleEndReached = () => {
    if (!isEmpty(fetchInvoiceResponse?.data?.invoices)) {
      nextPage();
    }
  };

  const onInfoCardPress = (item: Invoice) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.INVOICE_DETAILS_SCREEN,
      params: {
        id: item?.id,
      },
    });
  };

  const renderItem = React.useCallback(({ item, index }) => {
    return (
      <InvoiceInfoCard
        key={index}
        item={item}
        screen={screen}
        onInfoCardPress={
          screen === 'payment' ? () => {} : () => onInfoCardPress(item)
        }
      />
    );
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  return (
    <>
      {screen != 'Daybook' ? (
        <View style={[{ height: 'auto' }]}>
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              globalStyles.flexRow,
              globalStyles.pH10,
              globalStyles.mV10,
            ]}
          >
            {invoiceStatusTypes?.map((i) => (
              <View>
                <TouchableOpacity
                  onPress={() => {
                    resetPageNo();
                    dispatch(updateSelectedInvoiceStatus(i));
                  }}
                  style={[
                    globalStyles.borderRd20,
                    globalStyles.flexRowAlCenterJcCenter,
                    globalStyles.p6,
                    globalStyles.pH14,
                    globalStyles.mH2,
                    {
                      borderWidth: 1,
                      borderColor:
                        selectedInvoiceStatus?.value === i?.value
                          ? colors['lightTheme'].black
                          : colors['lightTheme'].darkGrey,
                      backgroundColor:
                        selectedInvoiceStatus?.value === i?.value
                          ? colors['lightTheme'].black
                          : colors['lightTheme'].transparent,
                      opacity: 1,
                    },
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold14,
                      {
                        color:
                          selectedInvoiceStatus?.value === i?.value
                            ? colors['lightTheme'].white
                            : colors['lightTheme'].darkGrey,
                      },
                    ]}
                  >
                    {i?.value}
                  </Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      ) : (
        <></>
      )}

      {pageNo === 1 && loading ? (
        <ListShimmerLoader paddingTop={paddingTop} />
      ) : (
        <FlashList
          data={invoiceList}
          estimatedItemSize={90}
          renderItem={renderItem}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.2}
          ListFooterComponent={
            config.paginatedLoading ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].black}
              />
            ) : null
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: paddingTop,
            ...globalStyles.pH12,
            paddingBottom: screen === 'payment' ? 200 : 20,
          }}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText="No Invoices Found"
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </>
  );
};
