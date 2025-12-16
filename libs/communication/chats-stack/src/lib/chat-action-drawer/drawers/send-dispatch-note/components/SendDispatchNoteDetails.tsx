import React from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  dispatch,
  DispatchList,
  DispatchListResponse,
  getWorkspaceId,
  ListInputItemOptions,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, TableSkeleton, ThemeContext } from '@zonofi/shared';

interface SendDispatchDetailsProps {
  dispatchNoteData: DispatchList[];
  columns: any[];
  getColumnData: any;
  fetchDispatchListResponse: any;
  setDateSelectionRange: (range: { startDate: Date; endDate: Date }) => void;
  pageNo: number;
  setPageNo: (value: number) => void;
  pageSize: number;
  setPageSize: (value: number) => void;
  openCalender: boolean;
  dateSelectionRange: { startDate: Date; endDate: Date };
  setOpenCalender: (balue: boolean) => void;
  fetchDispatchList: any;
}

export const SendDispatchNoteDetails: React.FC<SendDispatchDetailsProps> = ({
  dispatchNoteData,
  columns,
  getColumnData,
  fetchDispatchListResponse,
  setDateSelectionRange,
  pageNo,
  setPageNo,
  pageSize,
  setPageSize,
  dateSelectionRange,
  openCalender,
  setOpenCalender,
  fetchDispatchList,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const renderTable = () => {
    return fetchDispatchListResponse?.isLoading ? (
      <TableSkeleton columnCount={5} />
    ) : fetchDispatchListResponse?.data?.dispatchList?.length === 0 ? (
      <span style={{ ...theme.fontConfig.regular, padding: 14, flex: 1 }}>
        No Dispatch Notes Found
      </span>
    ) : (
      <AllInclusiveTable
        customStyles={{
          borderTop: '1px solid #EEEFF2',
          borderBottom: '1px solid #EEEFF2',
        }}
        columns={columns}
        data={getColumnData() || []}
        wrapperClassName={'fixActionColumn order-data-table orderReceipt'}
      />
    );
  };
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        overflow: 'hidden',
        backgroundColor: '#fff',
        borderRadius: '12px',
        border: '1px solid #d9d9d9',
      }}
    >
      <div style={{ padding: '0px 16px' }}>
        <CustomHeader
          left={['heading']}
          right={[
            'search',
            'columns',
            'calendar',
            'filter',
            'break',
            'pagination',
          ]}
          heading={{ text: 'Dispatch Note', fontSize: 16 }}
          pagination={{
            pageNo: pageNo,
            setPageNo: setPageNo,
            startRecord: fetchDispatchListResponse.data?.startRecord ?? 0,
            endRecord: fetchDispatchListResponse.data?.endRecord ?? 0,
            totalRecords: fetchDispatchListResponse.data?.totalRecords ?? 0,
            lastPage: Math.ceil(
              (fetchDispatchListResponse?.data?.totalRecords || 0) / pageSize
            ),
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions.dispatchStatus],
          }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
          search={{
            handleKeyEnter: () => {},
            searchData: [],
            placeholderText: 'Search by AWB/LR/Docket No',
            onCancelSearch: () => {
              dispatch(updateSearchKey(''));
              fetchDispatchList({ workspaceId: workspaceId });
            },
          }}
        />
        <AppliedSmartFilterView />
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>{renderTable()}</div>
      {/* <DispatchNoteDetailDrawer
    dispatchId={selectedId}
    open={isOpenDeatilsDrawer}
    onClose={() => setIsOpenDeatilsDrawer(!isOpenDeatilsDrawer)}
  /> */}
    </div>
  );
};
