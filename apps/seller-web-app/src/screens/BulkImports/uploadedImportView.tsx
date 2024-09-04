import React, { useContext } from 'react';
import {
  ThemeContext,
  AllInclusiveTable,
  TableSkeleton,
  ALL_ROUTES,
} from '@zonofi/shared';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { BulkUploadHeader } from '@zonofi/commerce-bulk-upload-stack';
import { useNavigate } from 'react-router-dom';
import { useUploadedBulkFileView } from './hooks/useUploadedBulkFileView';

export const UploadedBulkFileView: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const {
    fileName,
    getUploadedFileData,
    id,
    companyCode,
    recordsResponse,
    pageNo,
    setPageNo,
    pageSize,
    listInputItemOptionsFilters,
    onSelectPage,
    tabs,
    selectedTab,
    setSelectedTab,
    columns,
    getRowCellDataMap,
    editableData,
  } = useUploadedBulkFileView();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        overflow: 'hidden',
      }}
    >
      <BulkUploadHeader
        goBack={() => navigate(ALL_ROUTES.BULK_IMPORTS.path)}
        goBackText={`${fileName}`}
        redirectToMapping={false}
        showDownload={true}
        handleDownload={() =>
          getUploadedFileData({
            uploadBatchId: id,
            companyCode: companyCode,
          })
        }
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          background: '#fff',
          borderRadius: 6,
          margin: 10,
          marginTop: 0,
          flex: 1,
          overflow: 'hidden',
        }}
      >
        <div style={{ paddingLeft: 20 }}>
          <CustomHeader
            left={['tabs']}
            right={['search', 'filter', 'break', 'pagination']}
            headingStyle={{
              fontSize: 16,
              fontFamily: theme.fontConfig.bold.fontFamily,
            }}
            pagination={{
              startRecord: recordsResponse?.data?.startRecord,
              endRecord: recordsResponse?.data?.endRecord,
              totalRecords: recordsResponse?.data?.totalRecords ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                recordsResponse?.data?.totalRecords / pageSize
              ),
              setPageSize: onSelectPage,
              pageSize: pageSize,
            }}
            filter={{
              listInputItemOptions: listInputItemOptionsFilters,
            }}
            search={{}}
            tabs={{
              setSelectedTab: setSelectedTab,
              selectedTab: selectedTab,
              tabContent: tabs,
            }}
          />
          <AppliedSmartFilterView />
        </div>
        <div
          style={{
            display: 'flex',
            flex: 1,
          }}
        >
          {recordsResponse?.isLoading || recordsResponse?.isFetching ? (
            <TableSkeleton columnCount={5} />
          ) : editableData?.length === 0 ? (
            <span
              style={{
                ...theme.fontConfig.regular,
                display: 'flex',
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              No records found
            </span>
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getRowCellDataMap(editableData ?? []) ?? []}
              wrapperClassName="fixActionColumn"
            />
          )}
        </div>
      </div>
    </div>
  );
};
