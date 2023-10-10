import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  Platform,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  EmptyStateView,
  InvoiceDownloadModal,
  LatestReturnCard,
  RNSmartFilter,
  SVGS,
  SearchBar,
  SortDirection,
  Strings,
  ZONOAPPROUTES,
  batchCountFilter,
  colors,
  dateFilter,
  downloadCSVFile,
  getSelectedFilterIds,
  getSelectedFilterValues,
  globalStyles,
  returnAmountFilter,
  usePagination,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-easy-icon';
import { FlatList } from 'react-native';
import {
  ListInputItemOptions,
  ReturnOrder,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  getSortField,
  updateSortField,
  updateSearchKey,
  useAppSelector,
  useDownloadReturnOrderMutation,
  useGetReturnsMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';

const ICON_SIZE = 28;
export const ReturnsScreen: React.FC<
  BottomNavigationStackNavProps<'ReturnsScreen'>
> = ({ navigation, route }) => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetch, response] = useGetReturnsMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchTerm = useAppSelector(getSearchKey);

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const cfaView = false;
  const customerView = true;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [downloadSummary, downloadSummaryResponse] =
    useDownloadReturnOrderMutation();

  const sortField = useAppSelector(getSortField);
  const initialSortField = useMemo(
    () => ({
      field: 'date',
      direction: SortDirection.ASCENDING,
    }),
    []
  );
  const [selectedReturn, setSelectedReturn] = useState<{
    id: string;
    refNumber: string;
  }>();

  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(
      moment()
        .subtract(cfaView ? 30 : 90, 'days')
        .format('YYYY-MM-DD')
    ),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });

  const [list, setList] = useState<ReturnOrder[]>([]);
  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  useEffect(() => {
    if (!config.loading && !config.paginatedLoading && response?.data) {
      if (pageNo === 1) {
        setList(response?.data?.returnOrders);
      } else {
        setList((prevData) => [
          ...prevData,
          ...(response?.data?.returnOrders || []),
        ]);
      }
    }
  }, [response, config]);

  useEffect(() => {
    paginate(response, response?.data?.returnOrders, () => {});
  }, [response]);

  const handleEndReached = () => {
    if (!_.isEmpty(response?.data?.returnOrders)) {
      nextPage();
    }
  };

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
    }
  }, [refreshing]);

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo();
    }
  }, [appliedFilters, sortField]);

  useFocusEffect(
    useCallback(() => {
      dispatch(updateSortField(initialSortField));
    }, [])
  );
  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  const hideInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.close();
  }, []);

  const downloadReturnSummary = () => {
    downloadSummary({
      principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      body: {
        customerId: selectedPrincipal?.inviteId,
        includeProduct: true,
        includeInvoice: true,
        downloadContentType: 'csv',
        includeComments: true,
        returnOrderId: selectedReturn?.id?.toString(),
      },
    });
  };

  useEffect(() => {
    if (downloadSummaryResponse?.isSuccess && downloadSummaryResponse?.data) {
      downloadCSVFile(selectedReturn?.refNumber, downloadSummaryResponse?.data);
    }
  }, [downloadSummaryResponse]);

  useEffect(() => {
    if (searchTerm.length > 2) {
      resetPageNo();
    }
  }, [selectedPrincipal, appliedFilters, dateSelectionRange, searchTerm]);

  useFocusEffect(
    useCallback(() => {
      const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
      const getSelectedValues = (key) =>
        getSelectedFilterValues(appliedFilters, key);

      const handleSearchAndReturns = () => {
        const selectedImportSources = getSelectedValues(
          ListInputItemOptions.returnType
        );
        const selectedCfa = getSelectedIds(ListInputItemOptions.cfa);
        const selectedStatus = getSelectedValues(
          ListInputItemOptions.returnStatus
        );

        const filters = {
          ...(selectedImportSources.length > 0
            ? { importSources: selectedImportSources }
            : {}),
          ...(selectedCfa.length > 0 ? { cfaIds: selectedCfa } : {}),
          ...(selectedStatus.length > 0 ? { status: selectedStatus } : {}),
        };

        const body = {
          includeProduct: false,
          includeSummary: true,
          includeImportSources: true,
          includeStatus: true,
          includecfaIds: true,
          pageNo: pageNo,
          pageSize: 20,
          searchKeyword: searchTerm,
          sortBy: sortField?.field,
          sortDirection: sortField?.direction,
          customerId: selectedPrincipal.inviteId,
          userType: cfaView ? 'CFA' : customerView ? 'C' : '',
          filters: filters,
          startDate: moment(dateSelectionRange?.startDate?.toString()).format(
            'YYYY-MM-DD'
          ),
          endDate: moment(dateSelectionRange?.endDate?.toString()).format(
            'YYYY-MM-DD'
          ),
        };
        if (searchTerm.length === 0 || searchTerm.length > 2) {
          fetch({
            workSpaceId: selectedPrincipal.principalWorkspaceId,
            body: body,
            dispatchFilters: Object.keys(appliedFilters)?.length === 0,
          });
        }
      };

      handleSearchAndReturns();
    }, [
      sortField,
      pageNo,
      searchTerm,
      selectedPrincipal,
      dateSelectionRange,
      appliedFilters,
      cfaView,
    ])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(
          updateSortField({
            field: '',
            direction: SortDirection.ASCENDING,
          })
        );
      };
    }, [])
  );

  const onDownloadPress = (item: ReturnOrder) => {
    setSelectedReturn({
      id: item?.id?.toString(),
      refNumber: item?.refOrderNumber,
    });
    showInvoiceDownloadModal();
  };

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
          marginBottom: route?.params?.bottomInsets
            ? route.params.bottomInsets
            : 0,
        },
      ]}
    >
      <View
        style={[
          { backgroundColor: colors['lightTheme'].midnightBlue },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.mH12,
            globalStyles.mT10,
          ]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold18,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {Strings.RETURNS}
          </Text>
          <TouchableOpacity onPress={handlePresentModalPress}>
            <Icon
              name="sliders"
              type="font-awesome"
              size={ICON_SIZE}
              color={colors['lightTheme'].secondary}
              style={[globalStyles.mH12]}
            />
          </TouchableOpacity>
        </View>
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.mV12,
            globalStyles.mR12,
          ]}
        >
          <SearchBar
            placeholder={Strings.SEARCH_RETURNS}
            containerStyle={Platform.OS === 'ios' ? [globalStyles.p12] : []}
          />
        </View>
      </View>

      {pageNo === 1 && config.loading ? (
        <ActivityIndicator
          size={'large'}
          color={colors['lightTheme'].grey75Opacity}
          style={globalStyles.height100}
        />
      ) : (
        <FlatList
          data={list}
          style={[globalStyles.mH12]}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <LatestReturnCard
              isLatest={false}
              item={item}
              key={item.id}
              onPress={(id) => {
                // @ts-ignore
                navigation.navigate(ZONOAPPROUTES.RETURNS_STACK, {
                  screen: ZONOAPPROUTES.RETURN_DETAILS_SCREEN,
                  params: { id: id },
                });
              }}
              onDownloadPress={() => onDownloadPress(item)}
            />
          )}
          onEndReachedThreshold={0.001}
          onEndReached={handleEndReached}
          ListEmptyComponent={() => (
            <EmptyStateView
              icon={<SVGS.NoProduct />}
              headerText={"Sorry! We coundn't find any returns"}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
      <RNSmartFilter
        ref={bottomSheetModalRef}
        listInputItemOptions={[
          ListInputItemOptions.returnStatus,
          ListInputItemOptions.returnType,
        ]}
        sortFilters={[dateFilter, batchCountFilter, returnAmountFilter]}
        initialSortField={initialSortField}
      />
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        onClose={hideInvoiceDownloadModal}
        invoices={[]}
        orderNo={selectedReturn?.refNumber}
        downloadOrderSummary={downloadReturnSummary}
        orderSummaryLoading={downloadSummaryResponse?.isLoading}
      />
    </SafeAreaView>
  );
};
