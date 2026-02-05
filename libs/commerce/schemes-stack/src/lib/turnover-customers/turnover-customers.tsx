import React, { useMemo } from 'react';
import './turnover-customers.scss';

import {
  AllInclusiveTable,
  Avatar,
  CFA_COMMERCE_APP_ROUTES,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
} from '@zonofi/shared';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AvatarSizeVariants, GetString, ZoAvatar } from '@zonofi/zo-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  SiftScreenEnum,
  getSchemeType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import { TurnoverChipFilters } from '../turnover-chip-filters/turnover-chip-filters';

import { turnOverCustomerConfig } from './configs/turnover-customers';
import {
  TurnOverCustomerListItem,
  useTurnoverCustomers,
} from './hooks/use-turnover-customers';
import { useNavigate } from 'react-router-dom';

type ChipFilterType = 'pending-invoices' | 'invoices' | 'schemes' | 'customers';

interface TurnoverCustomersProps {
  selectedFilter: ChipFilterType;
  onFilterChange: (filter: ChipFilterType) => void;
}

export const TurnoverCustomers: React.FC<TurnoverCustomersProps> = ({
  selectedFilter,
  onFilterChange,
}) => {
  const {
    customers,
    handleKeyEnter,
    onClearSearch,
    pageNo,
    pageSize,
    setPageNo,
    onSelectPageSize,
    totalCount,
    startRecord,
    endRecord,
    onViewCustomer,
    dateSelectionRange,
    setDateSelectionRange,
    openCalender,
    setOpenCalender,
    isLoading,
  } = useTurnoverCustomers();
  const navigate = useNavigate();
  const schemeType = useAppSelector(getSchemeType);

  const columns = useReactTableCell(turnOverCustomerConfig as any);
  const [isAddSchemeHovered, setIsAddSchemeHovered] = React.useState(false);

  const AddSchemeButton = () => (
    <div
      onMouseEnter={() => setIsAddSchemeHovered(true)}
      onMouseLeave={() => setIsAddSchemeHovered(false)}
      onClick={() => navigate(CFA_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME)}
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: '5px 15px',
        margin: '4px 2px',
        height: '38px',
        boxSizing: 'border-box',
        cursor: 'pointer',
        borderRadius: 4,
        backgroundColor: '#EBF6FD',
        background: '#EBF6FD',
        border: '1px solid',
        borderColor: isAddSchemeHovered ? 'rgb(51, 167, 232)' : 'transparent',
      }}
    >
      <SHARED_SVGS.AddCircleUnfilled color="#33a7e8" />
      <span
        style={{
          color: '#33A7E8',
          fontSize: 16,
        }}
        className="primary-font-semibold"
      >
        Add Scheme
      </span>
    </div>
  );

  const tableData = useMemo(() => {
    return customers.map((cust: TurnOverCustomerListItem) => {
      return {
        id: cust.id,
        customerName: (
          <div className="turnover-customers-name-cell">
            {/* <Avatar size={32} title={cust.customerName} cfa={true} /> */}
            <ZoAvatar
              title={cust.customerName}
              shape="round"
              variant={AvatarSizeVariants.LARGE}
            />
            <div className="turnover-customers-name-cell-text">
              <GetString
                text={cust.customerName}
                fontSize="14px"
                fontColor="#262626"
              />
              <GetString
                text={cust.contactName}
                fontSize="12px"
                fontStyle="regular"
                fontColor="#8C8C8C"
              />
            </div>
          </div>
        ),
        totalInvoices: String(cust.totalInvoices),
        totalInvoicesAmount: getFormattedAmount(cust.totalInvoicesAmount),
        schemeSKUs: String(cust.schemeSKUs),
        contributionAmount:
          schemeType === 'POINTS'
            ? cust.contributionAmount?.toString() || '0'
            : getFormattedAmount(cust.contributionAmount),
        appliedSchemes: String(cust.appliedSchemes),
        action: (
          <button
            type="button"
            className="turnover-customers-action-link"
            onClick={() => onViewCustomer(cust.id)}
          >
            <GetString
              text="View"
              fontSize="14px"
              fontStyle="semibold"
              fontColor="#32A7E8"
            />
          </button>
        ),
      };
    });
  }, [customers, onViewCustomer]);

  return (
    <div className="turnover-customers">
      <div className="turnover-customers-table-card">
        <div className="turnover-customers-table-header">
          <CustomHeader
            left={['other']}
            right={[
              'search',
              'filter',
              'calendar',
              'break',
              'customComponent',
              'break',
              'pagination',
            ]}
            pagination={{
              startRecord,
              endRecord,
              totalRecords: totalCount,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(totalCount / pageSize),
              setPageSize: onSelectPageSize,
              pageSize,
            }}
            customComponents={[<AddSchemeButton key="add-scheme" />]}
            filter={{
              listInputItemOptions: [],
            }}
            columnsFilter={{
              columns: [],
              setColumns: () => {},
            }}
            extraJSXElements={[
              <TurnoverChipFilters
                key="chip-filters"
                selectedFilter={selectedFilter}
                onFilterChange={onFilterChange}
              />,
            ]}
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: () => <div />,
              onCancelSearch: onClearSearch,
              searchData: [],
              showSearchCard: false,
              isLoading: isLoading,
              showEnterIcon: true,
              placeholderText: 'Search by Customer Name',
            }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            SiftScreenType={SiftScreenEnum.TURNOVER_CUSTOMERS}
            customHeaderStyles={{
              paddingLeft: 0,
              paddingRight: 0,
            }}
          />
        </div>

        <div className="turnover-customers-table-wrapper">
          {tableData?.length === 0 ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoCustomersImage}
              text={'No Customers Available to Show'}
            />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={tableData || []}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
                fontColor: '#595959',
              }}
              wrapperClassName="fixActionColumn turnover-customers-table"
            />
          )}
        </div>
      </div>
    </div>
  );
};
