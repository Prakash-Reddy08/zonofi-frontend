import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import * as React from 'react';
import { useState } from 'react';
import { GetBillingSummaryResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
interface ICreditsTableProps {
  billingSummary: GetBillingSummaryResponse;
  pageNo: number;
  setPageNo: (val: number) => void;
  pageSize: number;
  setPageSize: (val: number) => void;
  startRecord: number;
  setStartRecord: (val: number) => void;
  endRecord: number;
  setEndRecord: (val: number) => void;
  totalCount: number;
  setTotalCount: (val: number) => void;
  dateSelectionRange: {
    startDate: Date;
    endDate: Date;
  };
  setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
  openCalendar: boolean;
  setOpenCalendar: (val: boolean) => void;
  isLoading: boolean;
}

export const CreditsTable: React.FunctionComponent<ICreditsTableProps> = ({
  billingSummary,
  pageNo,
  setPageNo,
  pageSize,
  setPageSize,
  startRecord,
  setStartRecord,
  endRecord,
  setEndRecord,
  totalCount,
  setTotalCount,
  dateSelectionRange,
  setDateSelectionRange,
  openCalendar,
  setOpenCalendar,
  isLoading,
}) => {
  const [isOpenDownloads, setIsOpenDownloads] = useState(false);

  const columnConfig = useAppSelector(getConfigByTableKey('credits'));
  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const typeObject = {
    SELLER_CONVERSION_BONUS: 'Seller Conversion Bonus',
    SELLER_SIGNUP_BONUS: 'Seller Signup Bonus',
    SPEND_ON_CAMPAIGN: 'Spend On Campaign',
    APPROVE_PURCHASE_REQUEST: 'Approve Purchase Request',
    PRODUCT_CATLOGUE: 'Product Catalogue',
    CUSTOMER: 'Customer',
    PAID_FOR_WHATSAPP: 'Paid For Whatsapp',
    PAID_FOR_ORDERS: 'Paid For Orders',
    SPENT_ON_ORDER: 'Spent on Order',
    SPENT_ON_WHATSAPP: 'Spent On Whatsapp',
    PAID_FOR_SERVICE: 'Paid For Service',
  };

  const renderTableHeader = () => {
    const customHeaderRightOptions: HeaderFeatures[] = [
      // 'search',
      // 'filter',
      'calendar',
      // 'newDownload',
      'break',
      // 'other',
      // 'break',
      'pagination',
    ];

    const onSelectPage = (pageSize: number) => {
      setPageSize(pageSize);
      setPageNo(1);
    };

    return (
      <div style={{ padding: '6px 16px' }}>
        <CustomHeader
          left={['heading']}
          right={customHeaderRightOptions}
          heading={{
            text: 'Summary',
            fontSize: 16,
          }}
          subHeading={{
            text: 'Summary of your wallet',
            textColor: '#8C8C8C',
            fontSize: 12,
          }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalendar,
            setOpen: setOpenCalendar,
          }}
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
          // filter={{
          //   listInputItemOptions: [
          //     ListInputItemOptions.divisions,
          //     // ListInputItemOptions.groups,
          //     ListInputItemOptions.customerStatus,
          //     ListInputItemOptions.onboardingStatus,
          //   ],
          //   stringInputItemOptions: [
          //     StringInputItemOptions.customerCode,
          //     StringInputItemOptions.mobileNumber,
          //   ],
          //   treeInputItemOptions: [
          //     TreeInputItemOptions.threadRoutes,
          //     TreeInputItemOptions.threadSegments,
          //   ],
          //   sales: editIcon,
          // }}
          // search={{
          //   handleKeyEnter: handleKeyEnter,
          //   renderSearchCard: () => null,
          //   searchData: customerSearchListRes?.data?.customers ?? [],
          //   showSearchCard: false,
          //   isLoading: customerSearchListRes?.isLoading,
          //   showEnterIcon: true,
          //   placeholderText:
          //     'Search by Customer Name, Customer Code, Mobile Number',
          // }}
          // download={{
          //   onClick: () => setIsOpenDownloads(true),
          // }}
          // SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
          extraJSXElements={[]}
          customHeight={50}
        />
        <AppliedSmartFilterView />
      </div>
    );
  };

  const getRowCellDataMap = (billingSummary: GetBillingSummaryResponse) => {
    return billingSummary?.transactionList?.map((item) => {
      return {
        type: typeObject[item?.transactionType],
        count:
          item?.additionalTransactionDetails?.total_conversation_count ?? '-',
        credit: (
          <div
            style={{ textAlign: 'right', color: '#2ABB7F' }}
            className="font-14-regular-primary"
          >
            {item?.direction === 'CR'
              ? getFormattedAmount(item?.absoluteAmount)
              : '-'}
          </div>
        ),
        debit: (
          <div
            style={{ textAlign: 'right', color: '#DD360C' }}
            className="font-14-regular-primary"
          >
            {item?.direction !== 'CR'
              ? getFormattedAmount(item?.absoluteAmount)
              : '-'}
          </div>
        ),
        balance: (
          <div
            style={{ textAlign: 'right' }}
            className="font-14-regular-primary"
          >
            {getFormattedAmount(item?.closingBalance)}
          </div>
        ),
        date: moment(item?.transactionDate).format('DD-MM-YYYY'),
      };
    });
  };

  const renderTable = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: '1',
          overflowY: 'scroll',
        }}
      >
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(billingSummary) ?? []}
            overrideCellWidth={true}
          />
        )}
      </div>
    );
  };

  React.useEffect(() => {
    if (billingSummary) {
      const size = billingSummary.size || 0;
      const page = billingSummary.page || 0;
      const totalCount = billingSummary.totalCount || 0;
      const end = size * page;
      const endRecord = end > totalCount ? totalCount : end;
      setStartRecord(size * (page - 1) + 1);
      setEndRecord(endRecord);
      setTotalCount(totalCount);
      setPageSize(size);
    }
  }, [billingSummary]);

  return (
    <div
      style={{
        backgroundColor: 'white',
        width: '100%',
        borderRadius: '8px',
        boxSizing: 'border-box',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        overflowY: 'hidden',
      }}
    >
      {renderTableHeader()}
      {renderTable()}
    </div>
  );
};
