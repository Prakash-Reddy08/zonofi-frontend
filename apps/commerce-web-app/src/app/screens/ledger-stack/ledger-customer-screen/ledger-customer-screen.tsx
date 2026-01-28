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
  LedgerCustomerResponse,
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
import { LedgerSettingsDrawer } from '@zonofi/commerce-ledger-stack';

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
  const [openLedgerSettings, setOpenLedgerSettings] = useState<boolean>(false);

  const [ledgerCustomersData, setLedgerCustomerData] =
    useState<LedgerCustomerResponse>();
  const [fetchLedgerCustomersAPI, fetchLedgerCustomersAPIResponse] =
    useLedgerCustomerMutation();
  const [fetchLedgerCustomersSearchAPI, fetchLedgerCustomersSearchAPIResponse] =
    useLedgerCustomerMutation();
  const [fetchCustomerAPI, fetchCustomerAPIResponse] =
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
    dispatch(
      updateSelectedCustomerDetails({
        id: item?.inviteId,
        name: item?.customerName ?? '',
      })
    );
    if (item?.lastUpdatedDate !== 'N/A') {
      dispatch(updateLedgerLastUpdatedDate(item?.lastUpdatedDate));
    }
    navigate(`${location.pathname}/${item?.inviteId}`);
  };

  const onClickEnter = () => {
    if (searchKey?.length > 1) {
      fetchCustomerAPI({
        workspaceId: workspaceId,
        searchKey: searchKey,
        pageNo: 1,
        pageSize: 20,
      });
    }
  };

  const getData = () => {
    return ledgerCustomersData?.data?.map((item, index) => {
      return {
        // sNo: item?.sNo,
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
        creditLimit: getFormattedAmount(item?.creditLimit, true),
        outstandingAmt:
          item?.outstandingAmount === 0
            ? '₹0'
            : `${
                item?.outstandingAmount > 0 ? 'DR ' : 'CR '
              } ${getFormattedAmount(Math.abs(item?.outstandingAmount), true)}`,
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

  const fetchLedgerList = () => {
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
  };

  useEffect(() => {
    fetchLedgerList();
  }, [pageNo, pageSize, sortBy, sortDirection]);

  useEffect(() => {
    if (fetchLedgerCustomersAPIResponse?.isSuccess) {
      setLedgerCustomerData(fetchLedgerCustomersAPIResponse?.data);
    }
  }, [fetchLedgerCustomersAPIResponse]);

  useEffect(() => {
    setLedgerCustomerData(fetchLedgerCustomersSearchAPIResponse?.data);
  }, [fetchLedgerCustomersSearchAPIResponse]);

  useEffect(() => {
    if (
      searchKey?.length > 1 &&
      searchActive &&
      fetchCustomerAPIResponse?.isSuccess
    ) {
      if (fetchCustomerAPIResponse?.data?.customers?.length > 0) {
        fetchLedgerCustomersSearchAPI({
          sellerWorkspaceId: workspaceId,
          filters: {
            inviteIds: [
              ...fetchCustomerAPIResponse?.data?.customers?.map((i) => i?.id),
            ],
          },
          pageNo: 1,
          pageSize: 20,
          sortBy: sortBy,
          sortOrder: sortDirection,
        });
      } else {
        setLedgerCustomerData({
          data: [],
          endRecord: 0,
          startRecord: 0,
          totalRecord: 0,
        });
      }
    }
  }, [fetchCustomerAPIResponse]);

  return (
    <div className="ledger-customer-screen">
      <div className="ledger-customer-screen-header">
        <CustomHeader
          left={['heading']}
          right={['search', 'settings', 'break', 'pagination']}
          heading={{ text: 'Ledgers' }}
          search={{
            renderSearchCard: (item, search) => <></>,
            searchData: [],
            handleKeyEnter: onClickEnter,
            showEnterIcon: true,
            showSearchCard: false,
            isLoading: false,
            onCancelSearch: () => {
              dispatch(updateSearchKey(''));
              dispatch(updateSearchActive(false));
              fetchLedgerList();
            },
            placeholderText:
              'Search by Customer Name, Customer Code, Mobile Number',
          }}
          pagination={{
            startRecord: ledgerCustomersData?.startRecord || 0,
            endRecord: ledgerCustomersData?.endRecord || 0,
            totalRecords: ledgerCustomersData?.totalRecord || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage:
              Math.ceil((ledgerCustomersData?.totalRecord || 0) / pageSize) ||
              0,
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
          settings={{
            onSettingsOpen: () => {
              setOpenLedgerSettings(true);
            },
          }}
        />
      </div>
      <div className="ledger-customer-screen-table">
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : ledgerCustomersData?.data?.length === 0 ||
          fetchLedgerCustomersAPIResponse?.isError ||
          fetchCustomerAPIResponse?.isError ? (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoFormsImage}
            heading="No Ledgers Found"
            text=""
          />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getData() || []}
            wrapperClassName={'fixActionColumn ledger-data-table'}
          />
        )}
      </div>
      {openLedgerSettings && (
        <LedgerSettingsDrawer
          open={openLedgerSettings}
          onClose={() => {
            setOpenLedgerSettings(false);
          }}
        />
      )}
    </div>
  );
};
