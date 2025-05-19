import { CustomHeader, HeaderFeatures } from '@zonofi/seller-design-system';
import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable } from '@zonofi/shared';
import * as React from 'react';
import { useState } from 'react';
  import { GetBillingSummaryResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
interface ICreditsTableProps {
  billingSummary: GetBillingSummaryResponse;
}

export const CreditsTable: React.FunctionComponent<ICreditsTableProps> = (
  props
) => {
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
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
  const renderTableHeader = () => {
    const customHeaderRightOptions: HeaderFeatures[] = [
      'search',
      'filter',
      'newDownload',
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
      <div style={{ padding: '16px 16px 0px 16px' }}>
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
        />
      </div>
    );
  };

  const getRowCellDataMap = (billingSummary: GetBillingSummaryResponse) => {
    return billingSummary?.transactionList?.map((item) => {
      return {
        type: item?.direction === 'CR' ? 'Credit' : 'Debit',
        count:
          item?.additionalTransactionDetails?.total_conversation_count ?? '-',
        credit: <div style={{textAlign: 'right', color: '#2ABB7F'}} className='font-14-regular-primary'>{ item?.direction === 'CR' ? getFormattedAmount(item?.absoluteAmount) : '-' }</div>,
        debit: <div style={{textAlign: 'right', color: '#DD360C' }} className='font-14-regular-primary'>{ item?.direction !== 'CR' ? getFormattedAmount(item?.absoluteAmount) : '-' }</div>,
        balance: <div style={{textAlign: 'right'}} className='font-14-regular-primary'>{getFormattedAmount(item?.closingBalance)}</div>,
        date: moment(item?.transactionDate).format('DD-MM-YYYY'),
      };
    });
  };

  const renderTable = () => {
    return (
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(props.billingSummary) ?? []}
        overrideCellWidth={true}
      />
    );
  };

  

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
      }}
    >
      {renderTableHeader()}
      {renderTable()}
    </div>
  );
};
