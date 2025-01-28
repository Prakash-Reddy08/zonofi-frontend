import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { DispatchList, DispatchListResponse } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, TableSkeleton, ThemeContext } from '@zonofi/shared';

interface SendDispatchDetailsProps {
  dispatchNoteData: DispatchList[];
  columns: any[];
  getColumnData: any;
  fetchDispatchListResponse: any;
}

export const SendDispatchNoteDetails: React.FC<SendDispatchDetailsProps> = ({
  dispatchNoteData,
  columns,
  getColumnData,
  fetchDispatchListResponse,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const renderTable = () => {
    return fetchDispatchListResponse?.isLoading ? (
      <TableSkeleton columnCount={5} />
    ) : fetchDispatchListResponse?.data?.dispatchList?.length === 0 ? (
      <span style={{ ...theme.fontConfig.regular, padding: 14, flex: 1 }}>
        No Ledger Found
      </span>
    ) : (
      <AllInclusiveTable
        customStyles={{
          borderTop: '1px solid #EEEFF2',
          borderBottom: '1px solid #EEEFF2',
        }}
        columns={columns}
        data={getColumnData() || []}
        wrapperClassName={'fixActionColumn'}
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
      }}
    >
      <div style={{ padding: '0px 16px' }}>
        <CustomHeader
          left={['heading']}
          right={['columns', 'calendar', 'filter', 'break', 'pagination']}
          heading={{ text: 'Dispatch Note', fontSize: 16 }}

          // extraJSXElements={[<CreatePriceList />]}
        />
        {/* <AppliedSmartFilterView /> */}
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {renderTable()}

        {/* <AllInclusiveTable
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
          columns={columns}
          data={getColumnData() || []}
          wrapperClassName={'fixActionColumn'}
        /> */}
      </div>
      {/* <DispatchNoteDetailDrawer
    dispatchId={selectedId}
    open={isOpenDeatilsDrawer}
    onClose={() => setIsOpenDeatilsDrawer(!isOpenDeatilsDrawer)}
  /> */}
    </div>
  );
};
