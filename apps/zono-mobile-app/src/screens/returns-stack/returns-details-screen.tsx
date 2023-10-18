import React, { useCallback, useEffect, useMemo } from 'react';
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
  getSortField,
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
  const downloadInvoiceModalRef = React.useRef<BottomSheetModal>(null);
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);

  // callbacks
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
  const sortField = useAppSelector(getSortField);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [fetch, response] = useGetReturnDetailsMutation();
  const [downloadSummary, downloadSummaryResponse] =
    useDownloadReturnOrderMutation();

  const getReturnDetails = () => {
    if (selectedPrincipal) {
      let body: any = {
        returnOrderId: returnId.toString(),
        includeProduct: true,
        customerId: selectedPrincipal.inviteId,
        sortBy: sortField?.field,
        sortDirection: sortField?.direction,
        includeComments: true,
      };
      if (searchTerm && searchTerm.length > 2) {
        body = { ...body, searchKeyword: searchTerm };
      }
      fetch({
        workSpaceId: selectedPrincipal?.principalWorkspaceId,
        body,
        dispatchFilters: true,
      });
    }
  };

  useFocusEffect(
    useCallback(() => {
      getReturnDetails();
    }, [selectedPrincipal, returnId, sortField])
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
            globalStyles.pH12,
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
        invoices={[]}
        orderNo={response?.data?.refOrderNumber}
        summaryFileName={response?.data?.refOrderNumber}
        selectedId={response?.data?.id?.toString()}
        variant="return"
      />
      <SearchModal
        ref={searchModalRef}
        onSearchClose={() => {
          hideSearchModal();
          dispatch(updateSearchKey(''));
        }}
        handleFilter={handleInnerFilter}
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
