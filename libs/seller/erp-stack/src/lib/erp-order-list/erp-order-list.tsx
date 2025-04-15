import { AllInclusiveTable, CustomHeader, ThemeContext } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React, { useContext } from 'react';
import './erp-order-list.scss';
import { ErpCustomHeader } from '@zonofi/seller-design-system';
interface ErpOrderCustomersListProps {
  columns: any;
  fetchRecordsAPIResponse: any;
  getCustomersListData: () => any[];
  pageNo: number;
  setPageNo: (val: number) => void;
  pageSize: number;
  onSelectPage: (val: number) => void;
  onClick: () => void;
  updateRecordAPIResponse: any;
}
export const ErpOrderCustomersList: React.FC<ErpOrderCustomersListProps> = ({
  columns,
  getCustomersListData,
  fetchRecordsAPIResponse,
  pageNo,
  setPageNo,
  pageSize,
  onSelectPage,
  onClick,
  updateRecordAPIResponse,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="erp-order-list-container">
      <ErpCustomHeader
        left={['heading']}
        right={['filter', 'break', 'pagination']}
        headingStyle={{
          fontSize: 16,
          fontFamily: theme.fontConfig.bold.fontFamily,
        }}
        heading={{
          text: 'Customer Product Mapping',
        }}
        pagination={{
          startRecord: fetchRecordsAPIResponse?.data?.startRecord,
          endRecord: fetchRecordsAPIResponse?.data?.endRecord,
          totalRecords: fetchRecordsAPIResponse?.data?.totalRecords ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            fetchRecordsAPIResponse?.data?.totalRecords / pageSize
          ),
          setPageSize: onSelectPage,
          pageSize: pageSize,
        }}
      />
      <AllInclusiveTable
        columns={columns}
        data={getCustomersListData() || []}
        wrapperClassName="fixActionColumn"
        tableContainerStyles={{ flex: 1 }}
      />
      <div className="erp-order-list-container-footer">
        <ZoButton
          label={'Create Bulk Order'}
          variant={'primary'}
          onClick={onClick}
          disabled={updateRecordAPIResponse?.isLoading}
          isLoading={updateRecordAPIResponse?.isLoading}
        />
      </div>
    </div>
  );
};
