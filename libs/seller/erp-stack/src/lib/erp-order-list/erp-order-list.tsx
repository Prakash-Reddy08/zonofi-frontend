import { AllInclusiveTable, CustomHeader, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

interface ErpOrderCustomersListProps {
  columns: any;
  fetchRecordsAPIResponse: any;
  getCustomersListData: () => any[];
  pageNo: number;
  setPageNo: (val: number) => void;
  pageSize: number;
  onSelectPage: (val: number) => void;
}
export const ErpOrderCustomersList: React.FC<ErpOrderCustomersListProps> = ({
  columns,
  getCustomersListData,
  fetchRecordsAPIResponse,
  pageNo,
  setPageNo,
  pageSize,
  onSelectPage,
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <>
      <CustomHeader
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
      />
    </>
  );
};
