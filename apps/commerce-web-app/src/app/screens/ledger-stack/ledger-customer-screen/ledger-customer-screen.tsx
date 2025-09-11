import React, { useEffect, useMemo, useState } from 'react';
import './ledger-customer-screen.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { LedgerCustomerConfig } from './ledger-customer-config';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import {
  dispatch,
  getAppliedFilters,
  getPaginationKey,
  getSearchActive,
  getSearchKey,
  getWorkspaceId,
  updateLedgerCreditLimit,
  updateLedgerLastUpdatedDate,
  updateSearchActive,
  updateSearchKey,
  updateSelectedCustomerDetails,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
  useLedgerCustomerMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { ZoCustomerDetails } from '@zonofi/zo-components';
import { isNaN } from 'lodash';
import { LedgerCustomerSearchCard } from '@zonofi/commerce-ledger-stack';

export const LedgerCustomerScreen: React.FC = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const searchActive = useAppSelector(getSearchActive);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [sortBy, setSortBy] = useState('updatedDate');
  const [sortDirection, setSortDirection] = useState('DESC');

  const [fetchLedgerCustomersAPI, fetchLedgerCustomersAPIResponse] =
    useLedgerCustomerMutation();
  const [fetchLedgerCustomersSearchAPI, fetchLedgerCustomersSearchAPIResponse] =
    useLedgerCustomerMutation();
  const [fetchCustomerByKeyAPI, fetchCustomerByKeyAPIResponse] =
    useLazyGetCustomerListSearchQuery();

  const isLoading = useMemo(() => {
    return fetchLedgerCustomersAPIResponse?.isLoading;
  }, [fetchLedgerCustomersAPIResponse]);

  const columns = useReactTableCell(
    LedgerCustomerConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const onGoToLedger = (item: {
    sNo: number;
    inviteId: string;
    customerName: string;
    customerCode: string;
    creditLimit: number;
    outstandingAmount: number;
    lastUpdatedDate: string;
  }) => {
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updateLedgerCreditLimit(item?.creditLimit));
    dispatch(updateLedgerLastUpdatedDate(item?.lastUpdatedDate));
    dispatch(
      updateSelectedCustomerDetails({
        id: item?.inviteId,
        name: item?.customerName ?? '',
      })
    );
    navigate(`${location.pathname}/${item?.inviteId}`);
  };

  const getData = () => {
    return fetchLedgerCustomersAPIResponse?.data?.data?.map((item, index) => {
      return {
        sNo: item?.sNo,
        customerName: (
          <ZoCustomerDetails
            customer={{
              id: item?.inviteId,
              companyName: item?.customerFirmName || 'N/A',
              customerName: item?.customerName || 'N/A',
              isLocked: false,
            }}
            index={index}
            onClick={() => {}}
          />
        ),
        customerCode: item?.customerCode,
        creditLimit: getFormattedAmount(item?.creditLimit),
        outstandingAmt: getFormattedAmount(item?.outstandingAmount),
        lastUpdatedDate: !isNaN(new Date(item?.lastUpdatedDate)?.getTime())
          ? moment(item?.lastUpdatedDate).format('DD/MM/YYYY')
          : '-',
        actions: (
          <div
            className="ledger-customer-screen-table-action"
            onClick={() => onGoToLedger(item)}
          >
            <span className="seller-font-size-regular primary-font-semibold">
              Go to Ledger
            </span>
            <SHARED_SVGS.RightArrowComp />
          </div>
        ),
      };
    });
  };

  useEffect(() => {
    fetchLedgerCustomersAPI({
      sellerWorkspaceId: workspaceId,
      filters: {
        inviteIds: [],
      },
      pageNo: pageNo,
      pageSize: pageSize,
      sortBy: sortBy,
      sortOrder: sortDirection,
    });
  }, [pageNo, pageSize, sortBy, sortDirection]);

  useEffect(() => {
    if (
      searchKey?.length > 1 &&
      searchActive &&
      fetchCustomerByKeyAPIResponse?.isSuccess
    ) {
      fetchLedgerCustomersSearchAPI({
        sellerWorkspaceId: workspaceId,
        filters: {
          inviteIds: [
            ...fetchCustomerByKeyAPIResponse?.data?.customers?.map(
              (i) => i?.id
            ),
          ],
        },
        pageNo: 1,
        pageSize: 20,
        sortBy: sortBy,
        sortOrder: sortDirection,
      });
    }
  }, [searchKey, fetchCustomerByKeyAPIResponse]);

  useEffect(() => {
    if (searchKey?.length > 1) {
      fetchCustomerByKeyAPI({
        workspaceId: workspaceId,
        searchKey: searchKey,
        pageNo: 1,
        pageSize: 20,
      });
    }
  }, [searchKey]);

  return (
    <div className="ledger-customer-screen">
      <div className="ledger-customer-screen-header">
        <CustomHeader
          left={['heading']}
          right={['search', 'break', 'pagination']}
          heading={{ text: 'Ledgers' }}
          search={{
            renderSearchCard: (item, search) => (
              <LedgerCustomerSearchCard
                item={item}
                onGoToLedger={onGoToLedger}
              />
            ),
            searchData: fetchLedgerCustomersSearchAPIResponse?.data?.data || [],
            handleKeyEnter: () => {},
            showEnterIcon: true,
            showSearchCard: searchActive,
            isLoading: fetchLedgerCustomersSearchAPIResponse?.isLoading,
            onCancelSearch: () => dispatch(updateSearchKey('')),
            placeholderText: 'Search by SKU and Product Title',
          }}
          pagination={{
            startRecord:
              fetchLedgerCustomersAPIResponse?.data?.startRecord || 0,
            endRecord: fetchLedgerCustomersAPIResponse?.data?.endRecord || 0,
            totalRecords:
              fetchLedgerCustomersAPIResponse?.data?.totalRecord || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage:
              Math.ceil(
                (fetchLedgerCustomersAPIResponse?.data?.totalRecord || 0) /
                  pageSize
              ) || 0,
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
        />
      </div>
      <div className="ledger-customer-screen-table">
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : fetchLedgerCustomersAPIResponse?.data?.data?.length === 0 ||
          fetchLedgerCustomersAPIResponse?.isError ? (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoFormsImage}
            heading="No Ledgers Found"
            text=""
          />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getData() || []}
            wrapperClassName={'fixActionColumn'}
          />
        )}
      </div>
    </div>
  );
};
