import {
  checkRouteType,
  LinearGradientCard,
  LoadingSpinner,
} from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import {
  LedgerEmptyElement,
  LedgerHeader,
  LedgerList,
  SearchCustomerModal,
} from '@zonofi/commerce-ledger-stack';
import _ from 'lodash';
import {
  Customer,
  CustomerRecordsEntity,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetCustomerInvoicesMutation,
  useGetCustomerLedgerMutation,
  useLazyGetActiveOrderQuery,
  useLazyGetCustomerSearchRecordsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useNavigation } from '@react-navigation/native';

export const LedgerScreen: React.FC = () => {
  const [openModal, setOpenModal] = useState(false);
  const [searchKey, setSearchKey] = useState('');
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerSearchRecordsQuery();
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerRecordsEntity>();
  const [fetch, response] = useGetCustomerLedgerMutation();
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [summaryData, setSummaryData] = useState<Customer>();
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });
  const [fetchActiveOrder] = useLazyGetActiveOrderQuery();
  const pageSize = 20;
  const [pageNo, setPageNo] = useState(1);
  const navigation = useNavigation()

  const navigateToPaymentDetails = (id: string) => {
    navigation.reset({
      // @ts-ignore
      routes: [{ name: principalWorkspaceDetails?.type }],
    });

    // @ts-ignore
    navigation.navigate('ledgerDetails', {paymentId: id});
  };

  useEffect(() => {
    fetchActiveOrder({
      sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
      customerInviteId: principalWorkspaceDetails?.inviteId,
    });
  }, [principalWorkspaceDetails]);

  useEffect(() => {
    if (checkRouteType(principalWorkspaceDetails?.type) === 'sales') {
      fetchCustomers({
        workspaceId: principalWorkspaceDetails?.sellerId ?? '',
        searchKey: searchKey,
      });
    }
  }, [searchKey, principalWorkspaceDetails]);

  useEffect(() => {
    if (
      customersResponse.isSuccess &&
      customersResponse.data &&
      customersResponse.data.records
    ) {
      setSelectedCustomer(customersResponse.data.records[0]);
    }
  }, [customersResponse]);

  const onSelectCustomer = (id: string) => {
    setSelectedCustomer(
      customersResponse.data?.records?.find((x) => x.id === id)
    );
    setOpenModal(false);
  };

  useEffect(() => {
    const payload = {
      sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
      startDate: moment(dateSelectionRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateSelectionRange.endDate).format('YYYY-MM-DD'),
      pageSize: pageSize,
      pageNo: pageNo,
    };
    const summaryPayload = {
      sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
      startDate: moment(dateSelectionRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateSelectionRange.endDate).format('YYYY-MM-DD'),
      includeOpeningBalance: true,
    };
    if (selectedCustomer) {
      fetch({ ...payload, inviteId: selectedCustomer?.id });
      fetchSummary({ ...summaryPayload, inviteId: selectedCustomer?.id });
    } else {
      fetch({ ...payload, inviteId: principalWorkspaceDetails?.inviteId });
      fetchSummary({
        ...summaryPayload,
        inviteId: principalWorkspaceDetails?.inviteId,
      });
    }
  }, [selectedCustomer, dateSelectionRange, pageNo, principalWorkspaceDetails]);

  useEffect(() => {
    if (summaryResponse?.isSuccess && summaryResponse?.data)
      setSummaryData(summaryResponse?.data?.customers[0]);
  }, [summaryResponse]);

  return (
    <LinearGradientCard cardStyle={{ flex: 1 }}>
      {customersResponse.isFetching ? (
        <LoadingSpinner size={'large'} />
      ) : _.isEmpty(customersResponse.data?.records) &&
        _.isEmpty(principalWorkspaceDetails?.customerId) ? (
        <LedgerEmptyElement setOpenModal={setOpenModal} />
      ) : (
        <>
          <LedgerHeader
            setOpenModal={setOpenModal}
            selectedCustomer={selectedCustomer}
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
            startRecord={response?.data?.startRecord ?? 0}
            endRecord={response?.data?.endRecord ?? 0}
            totalRecords={response?.data?.totalPartyAccountBook ?? 0}
            pageNo={pageNo}
            lastPage={Math.ceil(
              response?.data?.totalPartyAccountBook / pageSize
            )}
            setPageNo={setPageNo}
            summaryData={summaryData}
          />
          {response.isLoading ? (
            <LoadingSpinner size={'large'} />
          ) : (
            <LedgerList
              ledgers={response.data?.partyAccountBook}
              navigateToPaymentDetails={navigateToPaymentDetails}
              isSales={
                checkRouteType(principalWorkspaceDetails?.type) === 'sales'
              }
            />
          )}
        </>
      )}
      <SearchCustomerModal
        openModal={openModal}
        onClose={() => setOpenModal(false)}
        customerList={customersResponse.data?.records}
        onSelectCustomer={onSelectCustomer}
        searchKey={searchKey}
        setSearchKey={setSearchKey}
      />
    </LinearGradientCard>
  );
};
