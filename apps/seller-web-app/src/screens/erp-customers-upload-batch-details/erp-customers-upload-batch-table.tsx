import {
  AppliedSmartFilterView,
  ErpCustomHeader,
} from '@zonofi/seller-design-system';
import {
  BulkImportStatus,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { AllInclusiveTable } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React, { useState } from 'react';
import './erp-customers-upload-batch-table.scss';
interface ErpCustomersUploadBatchTableProps {
  response: any;
  onSetPageNo: (pageSize: number) => void;
  pageNo: number;
  pageSize: number;
  onSetPageSize: (pageSize: number) => void;
  columns: any;
  getColumnData: () => any[];
  uploadProducts: () => void;
  updateRecordAPIResponse: any;
  status: BulkImportStatus;
  tabs: any;
  selectedTab: number;
  setSelectedTab: (val: number) => void;
  isBatchEditable: boolean;
}
export const ErpCustomersUploadBatchTable: React.FC<
  ErpCustomersUploadBatchTableProps
> = ({
  response,
  onSetPageNo,
  pageNo,
  pageSize,
  onSetPageSize,
  columns,
  getColumnData,
  uploadProducts,
  updateRecordAPIResponse,
  status,
  selectedTab,
  setSelectedTab,
  tabs,
  isBatchEditable,
}) => {
  return (
    <>
      <ErpCustomHeader
        left={isBatchEditable ? [] : ['newTabs']}
        right={
          isBatchEditable ? ['pagination'] : ['filter', 'break', 'pagination']
        }
        pagination={{
          startRecord: response?.data?.startRecord ?? 0,
          endRecord: response?.data?.endRecord ?? 0,
          totalRecords: response?.data?.totalRecords ?? 0,
          setPageNo: onSetPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(response?.data?.totalRecords / pageSize),
          pageSize: pageSize,
          setPageSize: onSetPageSize,
        }}
        tabs={{
          setSelectedTab: setSelectedTab,
          selectedTab: selectedTab,
          tabContent: tabs,
        }}
        filter={{
          listInputItemOptions: [ListInputItemOptions.erpTaskStatus],
        }}
      />
      <div style={{ zIndex: 1, position: 'relative' }}>
        <AppliedSmartFilterView />
      </div>
      <AllInclusiveTable
        columns={columns}
        data={getColumnData() || []}
        tableContainerStyles={{
          flex: 1,
        }}
        wrapperClassName={'fixActionColumn'}
      />
      {isBatchEditable && (
        <div className="erp-customer-list-container-footer">
          <ZoButton
            label={'Upload Customers'}
            variant={'primary'}
            onClick={uploadProducts}
            disabled={updateRecordAPIResponse?.isLoading}
            isLoading={updateRecordAPIResponse?.isLoading}
          />
        </div>
      )}
    </>
  );
};
