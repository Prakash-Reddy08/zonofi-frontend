/* eslint-disable-next-line */
import React, { useContext, useMemo, useState } from 'react';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext, ALL_ROUTES } from '@zonofi/shared';
import {
  useAppSelector,
  getConfigByTableKey,
  getWorkspaceId,
  useLazyGetInvoiceDetailsQuery,
  useLazyGetCustomerInviteDetailsQuery,
  getWorkspace,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  useDownloadOrderInvoiceMutation,
  dispatch,
  updateColumnToggleState,
  updateSearchKey,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import { InvoicesDetailsList } from './invoicesDetailsList';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { OrderDetailsHeader } from './invoicesDetailsHeader';
import { InvoiceDetailsSummary } from './invoiceDetailsSummary';
import {
  CustomHeader,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';
import InvoiceDetailsSearchCard from './invoiceDetailsSearchCard';

export interface InvoiceDetailsProps {}

export const InvoiceDetailsScreen: React.FC<InvoiceDetailsProps> = () => {
  const columnConfig = useAppSelector(getConfigByTableKey('invoiceDetails'));
  const [getPaymentInvoiceById, response] = useLazyGetInvoiceDetailsQuery();
  const [getInviteDetails, inviteResponse] =
    useLazyGetCustomerInviteDetailsQuery();
  const [sortBy, setSortBy] = useState('invoiceDate');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
  const [pageSize, setPageSize] = useState(20);
  const searchText = useAppSelector(getSearchKey);
  const [pageNo, setPageNo] = useState(1);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(20);
  const [totalCount, setTotalCount] = useState(0);

  const [showSearchCard, setShowSearchCard] = useState(true);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [searchParams] = useSearchParams();
  const loggedInUserType = useGetLoggedInUserType();
  const workspaceData = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const [sortDirection, setSortDirection] = useState('DESC');
  const principalWorkspaceId = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceData?.id
    : linkedWorkspace?.principalWorkspaceId;
  const invoiceId = searchParams.get('id') ?? '';

  const [download, downloadResponse] = useDownloadOrderInvoiceMutation();

  const renderSearchCard = (item: any, searchKey: string) => {
    return (
      <InvoiceDetailsSearchCard
        InvoiceDate={item?.invoiceDate}
        docNumber={item?.docNumber}
        customerName={item?.customerName}
        dueOn={''}
        dueDate={item?.dueDate}
        invoiceAmount={item?.invoiceAmount}
      />
    );
  };

  const getData = () => {
    const inviteId = searchParams.get('inviteId');
    getPaymentInvoiceById({
      workspaceId: principalWorkspaceId,
      inviteId: invoiceId,
    });
    getInviteDetails({ inviteId });
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleKeyEnter = () => {
    setShowSearchCard(false);
  };

  const additionalColumns = Object.keys(columnConfig)
    .filter((key) => columnConfig[key].isAdditional)
    .map((filteredKey) => ({ ...columnConfig[filteredKey], key: filteredKey }));

  React.useEffect(() => {
    if (downloadResponse?.isSuccess) {
      const blob = new Blob([downloadResponse?.data], { type: 'text/csv' });
      const filename = `${response?.data?.docNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadResponse]);

  const isDownLoading = useMemo(
    () => downloadResponse.isLoading,
    [downloadResponse]
  );

  const onDownload = () =>
    download({
      workspaceId: principalWorkspaceId,
      body: {
        invoiceIds: [invoiceId],
        downloadType: 'IL',
        downloadFormat: 'text/csv',
        startDate: '',
        endDate: '',
      },
    });

  React.useEffect(() => {
    if (searchParams.get('id')) {
      getData();
    }
  }, [searchParams]);

  const navigateDetailPage = () => {};

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <OrderDetailsHeader
        value={response?.data?.docNumber}
        goBack={() => {
          if (loggedInUserType === 'distributor') {
            ALL_ROUTES.INVOICES_LIST_COMMERCE.method('Invoices');
          } else {
            navigate(`${ALL_ROUTES.INVOICES_LIST_CFA}`);
          }
        }}
        status={response?.data?.invoiceStatus}
        onDownload={onDownload}
        isDownloading={isDownLoading}
        isPaidInvoice={false}
        paymentStatus={''}
      />
      <InvoiceDetailsSummary
        invoiceDetails={response?.data}
        paymentData={inviteResponse?.data}
        isLoading={response?.isLoading || inviteResponse?.isLoading}
      />
      <LinearGradient
        colors={[
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 1.0, x: 0.0 }}
        style={{
          height: '100%',
          marginHorizontal: 10,
          borderRadius: 4,
        }}
      >
        <View style={{ height: '7%', marginTop: 7 }}>
          <CustomHeader
            left={['heading']}
            right={[
              'search',
              'filter',
              'columns',
              'calendar',
              'other',
              'pagination',
            ]}
            filter={{
              listInputItemOptions: [],
              stringInputItemOptions: [],
            }}
            heading={{ text: 'Invoiced Items' }}
            pagination={{
              startRecord: startRecord,
              endRecord: endRecord,
              totalRecords: totalCount,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(totalCount / pageSize),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            search={{
              renderSearchCard: renderSearchCard,
              handleKeyEnter: handleKeyEnter,
              showSearchCard: showSearchCard,
              searchData: [],
              isLoading: false,
              onCancelSearch: () => dispatch(updateSearchKey('')),
              placeholderText: 'Search by Product Title, SKU Code',
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: (val) => {
                dispatch(
                  updateColumnToggleState({
                    key: 'invoiceDetails',
                    toggleColumn: val.key,
                  })
                );
              },
            }}
          />
        </View>
        <AppliedSmartFilterView />
        <InvoicesDetailsList
          columnConfig={columnConfig}
          invoiceLineData={[]}
          sortDirection={sortDirection}
          setSortDirection={setSortDirection}
          setSortBy={setSortBy}
          handleNavigate={navigateDetailPage}
          handleDownload={() => {}}
          loaders={undefined}
        />
      </LinearGradient>
    </LinearGradient>
  );
};
