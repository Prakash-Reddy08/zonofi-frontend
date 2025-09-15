import React, { useContext, useEffect, useMemo } from 'react';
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
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUploadedBulkFileView } from './hooks/useUploadedBulkFileView';
import { PriceListAssignedCustomerList } from '@zonofi/commerce-price-list-stack';
import { MasterEnum } from '@zonofi/seller-rtk-store';

export const UploadedBulkFileView: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const {
    fileName,
    getUploadedFileData,
    id,
    companyCode,
    fetchRecordsAPIResponse,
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
    customHeaderRightOptions,
    onBack,
    openCalender,
    setOpenCalender,
    dateSelectionRange,
    setDateSelectionRange,
    getPriceListData,
    customersListDrawer,
    setCustomersListDrawer,
    getOrderListData,
  } = useUploadedBulkFileView();

  const [searchParams] = useSearchParams();
  const entity = searchParams.get('entity');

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
        goBack={onBack}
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
            right={customHeaderRightOptions}
            headingStyle={{
              fontSize: 16,
              fontFamily: theme.fontConfig.bold.fontFamily,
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
            filter={{
              listInputItemOptions: listInputItemOptionsFilters,
            }}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            search={{}}
            tabs={
              entity !== 'PRICE_LIST' && {
                setSelectedTab: setSelectedTab,
                selectedTab: selectedTab,
                tabContent: tabs,
              }
            }
          />
          <AppliedSmartFilterView />
        </div>
        <div
          style={{
            display: 'flex',
            flex: 1,
            overflow: 'auto',
          }}
        >
          {fetchRecordsAPIResponse?.isLoading ||
          fetchRecordsAPIResponse?.isFetching ? (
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
              data={
                entity === 'PRICE_LIST'
                  ? getPriceListData()
                  : entity === MasterEnum.CART_INBOUND
                    ? getOrderListData()
                    : (getRowCellDataMap(editableData ?? []) ?? [])
              }
              wrapperClassName="fixActionColumn"
            />
          )}
        </div>
        <PriceListAssignedCustomerList
          open={customersListDrawer?.open}
          onClose={() =>
            setCustomersListDrawer({
              open: false,
              customerList: [],
            })
          }
          customerList={customersListDrawer?.customerList}
          headingText="View Customers"
        />
      </div>
    </div>
  );
};
