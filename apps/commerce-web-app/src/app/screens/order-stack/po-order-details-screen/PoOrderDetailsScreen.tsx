import React, { useContext, useEffect, useState, useMemo } from 'react';
import {
  getFormattedAmount,
  LinearGradientCard,
  ThemeContext,
  getSelectedFilterIds,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  TableSkeleton,
  CFA_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  dispatch,
  updateHeaderVisible,
  useGetTrackPODetailsMutation,
  getConfigByTableKey,
  updateColumnToggleState,
  getAppliedFilters,
  useLazyDownloadPODetailsQuery,
  ListInputItemOptions,
  addListInputItems,
  clearAppliedFilter,
  getSearchKey,
  POLines,
  updateSearchKey,
  PoFile,
  updateSearchActive,
  useLazyDownloadPOFileDetailsQuery,
  EditLineData,
  UpdatedLine,
  useUpdatePoFileMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate, useLocation } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
import {
  OrderDetailsHeader,
  PODetailsSearchCard,
  PoOrderDetailsList,
  PoOrderDetailsSummary,
  ProductDetailsDrawer,
  PoOrderEditList,
} from '@zonofi/commerce-masters-stack';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _, { isArray, isEmpty } from 'lodash';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import moment from 'moment';
import {
  UseTableConfigSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import { Linking, View } from 'react-native';

export const PoOrderDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedTab = location.state && location.state.selectedTab;
  const [isEdit, setIsEdit] = useState(false);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [downloadPoFileDetails, downloadPoFileResponse] =
    useLazyDownloadPOFileDetailsQuery();
  const [oldLinesData, setOldLinesData] = useState<EditLineData[]>([]);
  const [editableData, setEditableData] = useState<EditLineData[]>([]);
  const [updatePOFileLine, updatePOFileResponse] = useUpdatePoFileMutation();

  const [selectedProductId, setSelectedProductId] = useState('');
  const [isOpen, setIsOpen] = React.useState(false);

  const workspaceId = principalWorkspaceDetails?.sellerId;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('sequence');
  const poEditConfig = useAppSelector(getConfigByTableKey('trackPoEdit'));
  const trackPoConfig = UseTableConfigSelector('TrackPODetails');
  const columnConfig = isEdit ? poEditConfig : trackPoConfig;

  const selectedPrincipalName = principalWorkspaceDetails.spaceName;

  const [fetch, response] = useGetTrackPODetailsMutation();
  const [download, downloadResponse] = useLazyDownloadPODetailsQuery();
  const searchKey = useAppSelector(getSearchKey);

  const [filteredData, setFilteredData] = useState<POLines[]>([]);
  const [filterEmpty, setFilterEmpty] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();
  const columnKey =
    loggedInUserType === 'cfa'
      ? isEdit
        ? 'trackPoEdit'
        : 'cfaTrackPODetails'
      : 'customerTrackPODetails';

  const poFileId =
    loggedInUserType === 'cfa'
      ? location?.pathname?.split('/')[4]
      : location?.pathname?.split('/')[6];

  const goBack = () => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method(selectedPrincipalName),
        {
          state: location.state,
        }
      );
    } else if (loggedInUserType === 'cfa') {
      navigate(CFA_COMMERCE_APP_ROUTES.ORDERS_LIST, {
        state: location.state,
      });
    }
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const invoiceFilterItems = [
    { id: 'invoiced', value: 'Invoiced', selected: false, eitherOr: true },
    {
      id: 'notInvoiced',
      value: 'Not Invoiced',
      selected: false,
      eitherOr: true,
    },
  ];

  const schemeFilterItems = [
    { id: 'Applied', value: 'Applied', selected: false, eitherOr: true },
    { id: 'NotApplied', value: 'Not Applied', selected: false, eitherOr: true },
  ];

  const onSaveChanges = () => {
    const oldLines = oldLinesData;
    const newLines = [...editableData];

    const updatedLines = [];
    newLines?.forEach((line) => {
      const lineData = {
        productVariantId: line?.productVariantId ?? '',
        distributorProductName: line?.distributorProductName,
        principleProductName: line?.productTitle?.text,
        distributorErpSku: line?.skuCode ?? '',
        principalErpSku: '',
        quantity: line?.newQty,
        poFileLineId: line?.poFileLineId ?? '',
      };
      if (
        line?.unMapped === false
      ) {
        updatedLines?.push({
          ...lineData,
          orderd: line?.orderId,
        });
      } else {
        updatedLines?.push(lineData);
      }
    });

    const currentLines = newLines?.map((x) => x?.productVariantId);

    const deletedLines = oldLines?.filter(
      (x) => !currentLines?.includes(x?.productVariantId) && x?.deleted
    );
    deletedLines?.forEach((line) => {
      updatedLines?.push({
        productVariantId: line?.productVariantId,
        poFileLineId: line?.poFileLineId,
        quantity: '0',
      });
    });
    updatePOFileLine({
      inviteId: selectedPrincipal.sellerId,
      fetchPoDetails: false,
      body: {
        poFileId: response?.data?.pofileId,
        lines: updatedLines,
        customerId: location.state?.customerId,
        workpsaceId: selectedPrincipal.sellerId,
      },
    });
  };

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  useEffect(() => {
    dispatch(
      addListInputItems({
        inputItems: invoiceFilterItems,
        key: ListInputItemOptions.invoice,
      })
    );
    dispatch(
      addListInputItems({
        inputItems: schemeFilterItems,
        key: ListInputItemOptions.scheme,
      })
    );
  }, []);

  useEffect(() => {
    if (isEdit || filteredData) {
      const data = !_.isEmpty(filteredData)
        ? filteredData
        : response?.data?.lines;
      const filteredData_: EditLineData[] = data?.map((line) => ({
        sequence: Number(line?.sequence),
        skuCode: line?.productVariant?.sku,
        productTitle: {
          text:
            line?.productVariant?.translations &&
            isArray(line?.productVariant?.translations)
              ? line?.productVariant?.translations[0]?.name ?? '-'
              : '-',
          promotionId:
            line?.promotionIds && !_.isEmpty(line?.promotionIds)
              ? Number(line?.promotionIds[0])
              : 0,
        },
        orderNumber: line?.refOrderNumberL,
        promotionIds: line?.promotionIds,
        status: line?.status,
        pts: Number(line?.unitPrice),
        tax: getFormattedAmount(
          Number(line?.linePriceWithTax) - Number(line?.linePrice) ?? 0
        ),
        orderSaving: getFormattedAmount(
          Number(line?.linePrice) - Number(line?.discountedLinePrice)
        ),
        packSize: line?.packSize,
        orderedQty: line?.quantity,
        uploadedQty: line?.uploadedQty,
        orderedAmt: Number(line?.proratedLinePriceWithTax),
        productVariantId: line?.productVariantId,
        id: line?.cfaId,
        newQty: line?.quantity,
        orderLineId: line?.orderLineId,
        orderId: line?.orderId,
        poFileLineId: line?.poFileLineId,
        isEdited: false,
        divisionId: line?.divisionId,
        divisionName: line?.divisionName,
        multiMapping: '',
        minOrderQty: line?.MOQ || 1,
        remapped: false,
        unMapped: false,
        deleted: false,
        moqError: false,
      }));
      setEditableData(filteredData_);
      setOldLinesData(filteredData_);
    }
  }, [isEdit, filteredData]);

  useEffect(() => {
    if (workspaceId && poFileId) {
      dispatch(updateSearchActive(false));
      dispatch(updateSearchKey(''));
      fetch({
        workspaceId: workspaceId,
        body: {
          pofileId: poFileId,
          includeInvoice: true,
          includePromotion: true,
          includeTax: true,
          filter: {
            divisionIds: getSelectedIds(ListInputItemOptions.divisions),
            status: getSelectedIds(ListInputItemOptions.orderStatus),
            scheme: getSelectedIds(ListInputItemOptions.scheme)?.[0] ?? '',
            invoice: getSelectedIds(ListInputItemOptions.invoice)?.[0] ?? '',
          },
          searchKey: '',
          sortBy,
          sortDirection,
        },
        dispatchFilters: Object.keys(appliedFilters)?.length === 0,
      });
    }
  }, [
    workspaceId,
    poFileId,
    sortDirection,
    fetch,
    sortBy,
    appliedFilters,
    sortDirection,
  ]);

  const handleNavigate = (id: number) => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
          id,
          selectedPrincipalName
        ),
        { state: location.state }
      );
    } else if (loggedInUserType === 'principal') {
      navigate(CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(id), {
        state: location.state,
      });
    } else if (loggedInUserType === 'cfa') {
      navigate(
        `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(id)}?customerId=${
          location.state?.customerId
        }`,
        { state: location.state }
      );
    }

    dispatch(updateHeaderVisible(false));
  };

  useEffect(() => {
    if (!_.isEmpty(response?.data?.lines)) {
      setFilteredData(response?.data?.lines);
      setFilterEmpty(false);
    } else if (response.isSuccess && isEmpty(response?.data?.lines)) {
      setFilteredData([]);
    } else {
      setFilterEmpty(true);
    }
  }, [response, appliedFilters]);

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  // clear the applied filters on unmount
  useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  useEffect(() => {
    if (searchKey.length !== 0) {
      let searchTerm = searchKey?.toLowerCase();
      setFilteredData(
        response?.data?.lines?.filter((item) => {
          return (
            item?.productVariant?.sku?.toLowerCase().includes(searchTerm) ||
            item?.productVariant?.translations[0]?.name
              ?.toLowerCase()
              .includes(searchTerm) ||
            item?.refOrderNumberL?.toLowerCase().includes(searchTerm) ||
            item?.erpOrderNumber?.toLowerCase().includes(searchTerm)
          );
        })
      );
    } else {
      setFilteredData(response?.data?.lines);
    }
  }, [searchKey]);

  useEffect(() => {
    if (downloadResponse?.isSuccess) {
      const blob = new Blob([downloadResponse?.data], { type: 'text/csv' });
      const filename = `${response?.data?.pofileId}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadResponse]);

  useEffect(() => {
    if (downloadPoFileResponse?.data && downloadPoFileResponse?.isSuccess) {
      Linking.openURL(downloadPoFileResponse?.data);
    }
  }, [downloadPoFileResponse]);

  const isDownLoading = useMemo(
    () => downloadResponse.isLoading || downloadResponse.isFetching,
    [downloadResponse]
  );

  const updateEditableData = (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    newLines?: EditLineData[],
    poFileLineId?: string
  ) => {
    const selectedLineIndex = editableData?.findIndex(
      (line) => line?.poFileLineId === poFileLineId
    );
    switch (actionType) {
      case 'addLine':
        setEditableData((prevState) => {
          return [...prevState, updatedLineData];
        });
        break;
      case 'remapLine':
        if (selectedLineIndex !== -1) {
          const newEditableData = [...editableData];
          newEditableData[selectedLineIndex] = {
            ...updatedLineData,
            remapped: true,
          };
          setEditableData(newEditableData);
        }
        break;
      case 'findProduct':
        if (selectedLineIndex !== -1) {
          const newEditableData = [...editableData];
          newEditableData[selectedLineIndex] = {
            ...updatedLineData,
            unMapped: true,
          };
        }
   
        break;
      case 'updateLine':
        if (selectedLineIndex !== -1) {
          const newEditableData = [...editableData];
          newEditableData[selectedLineIndex] = {
            ...updatedLineData,
          };
          setEditableData(newEditableData);
        }
        break;
      case 'deleteLine':
        setEditableData((prevState) => {
          return prevState?.filter(
            (line) => line?.productVariantId !== productVariantId
          );
        });
        setOldLinesData(
          oldLinesData?.map((data) =>
            data?.productVariantId === productVariantId
              ? {
                  ...data,
                  deleted: true,
                }
              : data
          )
        );
        break;
      case 'errorLine':
        setEditableData(
          editableData?.map((data) => {
            if (data?.productVariantId === productVariantId) {
              return { ...data, moqError: updatedLineData.moqError };
            } else {
              return data;
            }
          })
        );
        break;
      case 'addMultipleLines':
        setEditableData((prevState) => {
          return [...prevState, ...newLines];
        });
        break;
      default:
        return;
    }
  };

  const renderSearchCard = (item: POLines, searchKey: string) => {
    return (
      <PODetailsSearchCard
        key={item?.sku}
        id={item?.productVariant?.sku?.toString()}
        date={moment(item?.createdAt).format('DD/MM/YYYY')}
        title={item?.productVariant?.translations?.[0]?.name?.toString() ?? '-'}
        pts={getFormattedAmount(Number(item?.unitPrice))}
        tax={getFormattedAmount(Number(item?.taxAmount))}
        status={item?.status ?? '-'}
        orderedAmt={getFormattedAmount(Number(item.linePriceWithTax))}
        orderedQty={item?.quantity?.toString()}
        invoicedItems={item?.invoice?.totalItems?.toString() ?? '-'}
        invoiceAmt={
          getFormattedAmount(Number(item.invoice?.totalAmount)) || '-'
        }
        enableDivider={true}
      />
    );
  };

  const onDownload = () =>
    download({
      workspaceId: workspaceId,
      poFileId: response?.data?.pofileId,
    });

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1, paddingBottom: '0.2%', marginHorizontal: 10 }}
    >
      <OrderDetailsHeader
        value={response?.data?.poNumber ?? '-'}
        isDownloading={isDownLoading}
        goBack={goBack}
        invoices={response?.data?.invoiceSummary?.invoices?.map(
          (curInvoice) => ({
            id: curInvoice.invoiceId,
            invoiceNumber: curInvoice.invoiceNumber,
          })
        )}
        onDownload={onDownload}
        showReOrderIcon={false}
        isCfaView={loggedInUserType === 'cfa'}
        showOrderLogs={false}
        fromPoDetails={!response?.data?.lines?.every((x) => x?.refOrderNumberL)}
        setIsEdit={setIsEdit}
        isEdit={isEdit}
        onSaveChanges={onSaveChanges}
      />
      <PoOrderDetailsSummary
        summary={response?.data}
        onDownload={
          response?.data?.importSource === 'upload'
            ? () =>
                downloadPoFileDetails({
                  workspaceId,
                  poFileId: response?.data?.pofileId,
                })
            : undefined
        }
      />
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          marginBottom: 10,
        }}
      >
        <View style={{ paddingHorizontal: 20 }}>
          <CustomHeader
            heading={{ text: 'Purchase Order Details' }}
            left={['heading']}
            right={['search', 'filter', 'columns']}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.invoice,
                ListInputItemOptions.scheme,
                ListInputItemOptions.divisions,
              ],
              stringInputItemOptions: [],
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: columnKey,
                    toggleColumn: val.key,
                  })
                );
              },
            }}
            search={{
              renderSearchCard: renderSearchCard,
              searchData: [],
              handleKeyEnter: () => {},
              showSearchCard: false,
              isLoading: false,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText:
                'Search by SKU, CO Number, Product Title and Order Number',
            }}
          />
          <AppliedSmartFilterView />
        </View>
        {response?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : !_.isEmpty(filteredData) ? (
          isEdit ? (
            <PoOrderEditList
              data={editableData}
              setData={setEditableData}
              updateEditableData={updateEditableData}
              poFileId={response?.data?.pofileId}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={columnConfig}
              handleNavigate={handleNavigate}
              setIsOpen={setIsOpen}
              setSelectedProductId={setSelectedProductId}
            />
          ) : (
            <PoOrderDetailsList
              data={filteredData}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              columnConfig={columnConfig}
              handleNavigate={handleNavigate}
              setIsOpen={setIsOpen}
              setSelectedProductId={setSelectedProductId}
            />
          )
        ) : (
          <EmptyView
            image={SVGS.NoProducts}
            header={
              filterEmpty
                ? 'Sorry, we couldn’t find any Track PO’s.'
                : 'No matching track PO’s for the applied filter'
            }
            subHeader={''}
          />
        )}
      </LinearGradientCard>
      <ProductDetailsDrawer
        open={isOpen}
        closeDrawer={() => {
          setIsOpen(false);
          setSelectedProductId('');
        }}
        selectedSku={selectedProductId}
        includeSku={true}
      />
    </LinearGradient>
  );
};

export default PoOrderDetailsScreen;
