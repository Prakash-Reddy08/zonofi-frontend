import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import './credit-metrics.scss';
import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, TableSkeleton, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import { useMemo } from 'react';
import { GetBillingSummaryResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getAmountByCurrencyCode } from '@zonofi/common';
import LinearGradient from 'react-native-linear-gradient';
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
  const currentTheme = React.useContext(ThemeContext);

  const { theme } = currentTheme;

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
    PAID_FOR_PLATFORM: 'Paid For Platform',
    SPENT_ON_DAU: 'Spent on Daily Active Users',
    SPENT_ON_DAU_RECON: 'Spent on Monthly Active Users',
    SPEND_ON_SUBSCRIPTION: 'Spent on Subscription',
  };

  const currencyCode = useMemo(
    () => billingSummary?.CurrencyCode ?? 'INR',
    [billingSummary?.CurrencyCode]
  );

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
          item?.transactionType === 'SPENT_ON_WHATSAPP'
            ? (item?.additionalTransactionDetails?.total_conversation_count ??
              '-')
            : item?.transactionType === 'SPENT_ON_DAU' ||
                item?.transactionType === 'SPENT_ON_DAU_RECON'
              ? (item?.additionalTransactionDetails?.count ?? '-')
              : (item?.additionalTransactionDetails?.ordersCount ?? '-'),
        credit: (
          <div
            style={{ textAlign: 'right', color: '#2ABB7F' }}
            className="font-14-regular-primary"
          >
            {item?.direction === 'CR'
              ? getAmountByCurrencyCode(
                  item?.absoluteAmount,
                  currencyCode !== 'INR' ? 'USD' : 'INR'
                )
              : '-'}
          </div>
        ),
        debit: (
          <div
            style={{ textAlign: 'right', color: '#DD360C' }}
            className="font-14-regular-primary"
          >
            {item?.direction !== 'CR'
              ? getAmountByCurrencyCode(
                  item?.absoluteAmount,
                  currencyCode !== 'INR' ? 'USD' : 'INR'
                )
              : '-'}
          </div>
        ),
        balance: (
          <div
            style={{ textAlign: 'right' }}
            className="font-14-regular-primary"
          >
            {getAmountByCurrencyCode(
              item?.closingBalance,
              currencyCode !== 'INR' ? 'USD' : 'INR'
            )}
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
          zIndex: -1,
          flex: 1,
          maxHeight: '91vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(billingSummary) ?? []}
            overrideCellWidth={true}
            wrapperClassName={'fixActionColumn credits-data-table'}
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
    <LinearGradient
      colors={[
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        position: 'relative',
        borderRadius: 6,
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: '#D9D9D9',
        overflow: 'hidden',
      }}
    >
      <div style={{ paddingRight: '12px', boxSizing: 'border-box' }}>
        {renderTableHeader()}
      </div>
      {renderTable()}
    </LinearGradient>
  );
};
