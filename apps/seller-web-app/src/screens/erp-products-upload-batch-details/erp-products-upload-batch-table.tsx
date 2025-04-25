import { ErpCustomHeader } from '@zonofi/seller-design-system';
import { BulkImportStatus } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React, { useState } from 'react';
import './erp-products-upload-batch-table.scss';
interface ErpProductUploadBatchTableProps {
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
}
export const ErpProductUploadBatchTable: React.FC<
  ErpProductUploadBatchTableProps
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
}) => {
  return (
    <>
      <ErpCustomHeader
        heading={{
          text: 'Orders',
          styles: { marginLeft: '10px', fontSize: '14px' },
        }}
        left={['newTabs']}
        right={['pagination']}
        filter={{}}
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
      />
      <AllInclusiveTable
        columns={columns}
        data={getColumnData() || []}
        tableContainerStyles={{
          flex: 1,
        }}
        wrapperClassName={'fixActionColumn'}
      />
      {status === BulkImportStatus.ANALYSED && (
        <div className="erp-product-list-container-footer">
          <ZoButton
            label={'Upload Products'}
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
