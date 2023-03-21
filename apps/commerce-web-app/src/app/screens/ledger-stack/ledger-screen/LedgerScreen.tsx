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
  useLazyGetCustomerSearchRecordsQuery,
  useLazyGetCartDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';

export const LedgerScreen: React.FC = () => {
  const navigate = useNavigate();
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
  const pageSize = 20;
  const [pageNo, setPageNo] = useState(1);
  const [fetchActiveOrder, responseActiveOrder] = useLazyGetCartDetailsQuery();

  const navigateToPaymentDetails = (id: string) => {
    navigate(
      `/admin/${checkRouteType(
        principalWorkspaceDetails?.type
      )}/ledger/details?paymentId=${id}`
    );
  };

  useEffect(() => {
    if (
      principalWorkspaceDetails?.sellerId &&
      principalWorkspaceDetails?.inviteId
    )
      fetchActiveOrder({
        workspaceId: principalWorkspaceDetails?.sellerId,
        customerId: principalWorkspaceDetails?.inviteId,
      });
  }, [principalWorkspaceDetails]);

  console.log('Rakshit2', responseActiveOrder);
  //const numberOfItemsInCart = responseActiveOrder?.data?.orderLine?.length;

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
  }, [selectedCustomer, dateSelectionRange, pageNo]);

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
            lastPage={response?.data?.totalPartyAccountBook ?? 0 / pageNo}
            setPageNo={setPageNo}
            summaryData={summaryData}
          />
          {response.isLoading ? (
            <LoadingSpinner size={'large'} />
          ) : (
            <LedgerList
              ledgers={response.data?.partyAccountBook}
              navigateToPaymentDetails={navigateToPaymentDetails}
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
