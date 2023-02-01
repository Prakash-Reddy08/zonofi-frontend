import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import {
  LedgerEmptyElement,
  LedgerHeader,
  LedgerList,
  SearchCustomerModal,
} from '@zonofi/commerce-ledger-stack';
import _ from 'lodash';
import {
  CustomerRecordsEntity,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetCustomerLedgerMutation,
  useLazyGetCustomerSearchRecordsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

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
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });

  useEffect(() => {
    fetchCustomers({
      workspaceId: principalWorkspaceDetails?.sellerId ?? '',
      searchKey: searchKey,
    });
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
    if (selectedCustomer) {
      fetch({
        sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
        inviteId: selectedCustomer?.id,
        startDate: moment(dateSelectionRange.startDate).format('YYYY-MM-DD'),
        endDate: moment(dateSelectionRange.endDate).format('YYYY-MM-DD'),
      });
    }
  }, [selectedCustomer, dateSelectionRange]);

  return (
    <LinearGradientCard
      cardStyle={{ flex: 1, justifyContent: 'space-between' }}
    >
      {customersResponse.isFetching ? (
        <LoadingSpinner size={'large'} />
      ) : !_.isEmpty(customersResponse.data?.records) ? (
        <>
          <LedgerHeader
            setOpenModal={setOpenModal}
            selectedCustomer={selectedCustomer}
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
          />
          {response.isLoading ? (
            <LoadingSpinner size={'large'} />
          ) : (
            <LedgerList ledgers={response.data?.partyAccountBook} />
          )}
        </>
      ) : (
        <LedgerEmptyElement setOpenModal={setOpenModal} />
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
