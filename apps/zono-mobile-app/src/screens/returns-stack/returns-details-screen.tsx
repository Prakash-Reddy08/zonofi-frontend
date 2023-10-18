import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ReturnStackNavProps } from '../../navigation';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import {
  IconButtonGroup,
  InvoiceDownloadModal,
  RNSmartFilter,
  ReturnBatchItem,
  ReturnDetailsSummary,
  SearchModal,
  Strings,
  colors,
  getSelectedFilterIds,
  downloadCSVFile,
  globalStyles,
  useGetFilteredData,
  useGetSearchedData,
  SortDirection,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ListInputItemOptions,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  updateSearchKey,
  useAppSelector,
  useDownloadReturnOrderMutation,
  useGetReturnDetailsMutation,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import _ from 'lodash';
import { useFocusEffect } from '@react-navigation/native';

export const ReturnDetailsScreen: React.FC<
  ReturnStackNavProps<'ReturnDetailsScreen'>
> = ({ route }) => {
  const returnId = route.params?.id;
  const searchKey = useAppSelector(getSearchKey);

  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);

  // variables
  const snapPoints = React.useMemo(() => ['50%', '90%'], []);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const handleCloseModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);
  const handleSheetChanges = React.useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  const showInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.present();
  }, []);

  const hideInvoiceDownloadModal = React.useCallback(() => {
    downloadInvoiceModalRef?.current?.close();
  }, []);

  const showSearchModal = () => {
    searchModalRef?.current?.present();
  };
  const hideSearchModal = () => {
    searchModalRef?.current?.dismiss();
  };
  const showFilterModal = React.useCallback(() => {
    filterModalRef.current?.present();
  }, []);

  const handleInnerFilter = () => {
    searchModalRef?.current?.dismiss();
    filterModalRef.current?.present();
  };

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [fetch, response] = useGetReturnDetailsMutation();
  const [downloadSummary, downloadSummaryResponse] =
    useDownloadReturnOrderMutation();

  const [sortDirection, setSortDirection] = useState('DESC');
  const [sortBy, setSortBy] = useState('pts');

  const getReturnDetails = () => {
    if (selectedPrincipal) {
      let body: any = {
        returnOrderId: returnId.toString(),
        includeProduct: true,
        customerId: selectedPrincipal.inviteId,
        sortBy: sortBy,
        sortDirection: sortDirection,
        includeComments: true,
      };
      if (searchTerm && searchTerm.length > 2) {
        body = { ...body, searchKeyword: searchTerm };
      }
      fetch({
        workSpaceId: selectedPrincipal?.principalWorkspaceId,
        body,
        dispatchFilters: Object.keys(appliedFilters).length === 0,
      });
    }
  };

  useFocusEffect(
    useCallback(() => {
      getReturnDetails();
    }, [selectedPrincipal, returnId, sortBy, sortDirection])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const initialSearchData = useMemo(() => {
    return response?.data?.lines?.map((line) => {
      return {
        ...line,
        matchKeys: [
          line?.productVariant?.sku,
          line?.productVariant?.name,
          line?.batchNumber,
        ],
      };
    });
  }, [response?.data?.lines]);

  const { searchedData } = useGetSearchedData(initialSearchData, searchKey);

  const selectedFilters = {
    category: getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.batchCategory
    ),
    returnType: getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.returnType
    ),
    lineStatus: getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.returnLineStatus
    ),
  };

  const isFilterApplied = Object.values(selectedFilters).some(
    (filterIds) => filterIds?.length !== 0
  );

  const mappedLines = response?.data?.lines?.filter(
    (line) => !_.isEmpty(line?.batchId)
  );

  const { filteredData } = useGetFilteredData(mappedLines, [
    {
      key: 'category',
      value: selectedFilters?.category,
    },
    {
      key: 'returnType',
      value: selectedFilters?.returnType,
    },
    {
      key: 'status',
      value: selectedFilters?.lineStatus,
    },
  ]);

  const downloadReturnSummary = () => {
    downloadSummary({
      principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      body: {
        customerId: selectedPrincipal?.inviteId,
        includeProduct: true,
        includeInvoice: true,
        downloadContentType: 'csv',
        includeComments: true,
        returnOrderId: returnId?.toString(),
        sortDirection: SortDirection.DESCENDING,
      },
    });
  };

  useEffect(() => {
    if (downloadSummaryResponse?.isSuccess && downloadSummaryResponse?.data) {
      downloadCSVFile(
        `${response?.data?.refOrderNumber}`,
        downloadSummaryResponse?.data
      );
    }
  }, [downloadSummaryResponse]);

  return (
    <ScrollView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].brightGray },
      ]}
    >
      <ReturnDetailsSummary summary={response?.data} />
      <IconButtonGroup
        onFirstItemPress={handlePresentModalPress}
        firstItemDisabled={true}
        onSecondItemPress={showInvoiceDownloadModal}
        secondItemDisabled={_.isEmpty(response?.data?.refOrderNumber)}
      />
      <View
        style={[
          globalStyles.borderRd8,
          globalStyles.mH12,
          globalStyles.pV16,
          globalStyles.mV12,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pB8,
            globalStyles.mH12,
          ]}
        >
          <Text
            style={[
              globalStyles.poppinBold16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.RETURN_BATCHES}
          </Text>
          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity
              style={[globalStyles.mR12]}
              onPress={showSearchModal}
            >
              <Icon
                type="evilicon"
                name="search"
                size={28}
                color={colors['lightTheme'].grey}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={showFilterModal}>
              <Icon
                name="sliders"
                type="font-awesome"
                size={25}
                color={colors['lightTheme'].grey}
              />
            </TouchableOpacity>
          </View>
        </View>
        <Divider style={[globalStyles.divider, globalStyles.mT10]} />
        <View style={[globalStyles.pH12]}>
          {(isFilterApplied ? filteredData : response?.data?.lines)?.map(
            (item) => (
              <ReturnBatchItem item={item} />
            )
          )}
        </View>
      </View>
      <InvoiceDownloadModal
        ref={downloadInvoiceModalRef}
        onClose={hideInvoiceDownloadModal}
        invoices={[]}
        orderNo={response?.data?.refOrderNumber}
        downloadOrderSummary={downloadReturnSummary}
        orderSummaryLoading={downloadSummaryResponse?.isLoading}
      />
      <SearchModal
        ref={searchModalRef}
        onSearchClose={() => {
          hideSearchModal();
          dispatch(updateSearchKey(''));
        }}
        searchPlaceholder={Strings.SEARCH_SKU_PROD_TITLE}
        searchList={searchedData?.map((item) => (
          <ReturnBatchItem item={item} />
        ))}
      />
      <RNSmartFilter
        ref={filterModalRef}
        listInputItemOptions={[
          ListInputItemOptions.batchCategory,
          ListInputItemOptions.returnType,
          ListInputItemOptions.returnLineStatus,
        ]}
        hideSort={true}
      />
    </ScrollView>
  );
};
