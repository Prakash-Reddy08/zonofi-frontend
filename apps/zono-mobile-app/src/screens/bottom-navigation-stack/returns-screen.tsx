import React, { useCallback, useEffect, useState } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  Platform,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  ActionsHeader,
  AppliedFilters,
  ComingSoonPlaceholder,
  EmptyStateView,
  InitialSortValues,
  InvoiceDownloadModal,
  LatestReturnCard,
  RNSmartFilter,
  SVGS,
  SearchBar,
  SortFilters,
  Strings,
  Toast,
  ZONOAPPROUTES,
  colors,
  getConfigValue,
  getSelectedFilterIds,
  getSelectedFilterValues,
  globalStyles,
  usePagination,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-easy-icon';
import {
  ListInputItemOptions,
  ReturnOrder,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  getUserData,
  store,
  updateSearchKey,
  useAppSelector,
  useGetReturnsMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';

const ICON_SIZE = 28;
export const ReturnsScreen: React.FC<
  BottomNavigationStackNavProps<'ReturnsScreen'>
> = ({ navigation, route }) => {
  const userId = getUserData(store.getState())?.id;
  const COMING_SOON = !(
    getConfigValue('ENV') === 'uat' &&
    getConfigValue('ACTIVE_USER_IDS').includes(userId)
  );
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

  const appliedFilters = useAppSelector(getAppliedFilters);
  const sortField = appliedFilters.sortField;
  const [selectedReturn, setSelectedReturn] = useState<{
    id: string;
    refNumber: string;
  }>();

  const dateSelectionRange = {
    startDate: new Date(moment().subtract(90, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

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

  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
    };
  }, []);

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo();
    }
  }, [appliedFilters]);

  useEffect(() => {
    if (searchTerm.length > 2) {
      resetPageNo();
    }
  }, [searchTerm]);

  useFocusEffect(
    useCallback(() => {
      const selectedImportSources = getSelectedFilterValues(
        appliedFilters,
        ListInputItemOptions.returnType
      );
      const selectedCfa = getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.cfa
      );
      const selectedStatus = getSelectedFilterIds(
        appliedFilters,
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
        pageSize: 10,
        searchKeyword: searchTerm,
        sortBy: sortField?.field,
        sortDirection: sortField?.direction,
        customerId: selectedPrincipal.inviteId,
        userType: 'C',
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
          dispatchFilters: Object.keys(filters)?.length === 0,
        });
      }
    }, [pageNo, searchTerm, appliedFilters])
  );

  const onDownloadPress = (item: ReturnOrder) => {
    setSelectedReturn({
      id: item?.id?.toString(),
      refNumber: item?.refOrderNumber,
    });
    showInvoiceDownloadModal();
  };

  if (COMING_SOON) {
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
        <ActionsHeader title={Strings.RETURNS} />
        <ComingSoonPlaceholder featureName={Strings.RETURN_ORDERS} />
      </SafeAreaView>
    );
  }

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
          { backgroundColor: colors['lightTheme'].primary },
          globalStyles.bottomBorderR12,
          globalStyles.pH12,
        ]}
      >
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT12]}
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
            crossIcon={Boolean(searchTerm)}
            onCrossIconPress={() => {
              dispatch(updateSearchKey(''));
            }}
          />
        </View>
      </View>
      <AppliedFilters
        initialSortValue={InitialSortValues.initialReturnSort}
        openFilters={() => {
          handlePresentModalPress();
        }}
      />

      {pageNo === 1 && config.loading ? (
        <ActivityIndicator
          size={'large'}
          color={colors['lightTheme'].grey75Opacity}
          style={globalStyles.height100}
        />
      ) : (
        <FlashList
          data={list}
          estimatedItemSize={180}
          contentContainerStyle={{ paddingHorizontal: 12 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <LatestReturnCard
              isLatest={false}
              item={item}
              key={item.id}
              onPress={(id) => {
                dispatch(clearAppliedFilter());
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
        sortFilters={[
          SortFilters.dateFilter,
          SortFilters.batchCountFilter,
          SortFilters.returnAmountFilter,
        ]}
        initialSortField={InitialSortValues.initialReturnSort}
      />
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        invoices={[]}
        orderNo={selectedReturn?.refNumber}
        selectedId={selectedReturn?.id}
        summaryFileName={selectedReturn?.refNumber}
        variant="return"
      />
      <Toast />
    </SafeAreaView>
  );
};
