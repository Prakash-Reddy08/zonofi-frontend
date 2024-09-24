import React, { useContext } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  DispatchNoteDetailDrawer,
  ThemeContext,
} from '@zonofi/shared';
import './dispatch-note-screen.scss';
import useDispatchNote from './hooks/useDispatchNote';

export const DispatchNoteTableScreen = () => {
  const { theme } = useContext(ThemeContext);
  const {
    selectedId,
    isOpenDeatilsDrawer,
    columns,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    getColumnData,
    setIsOpenDeatilsDrawer,
  } = useDispatchNote();

  // const CreatePriceList = () => {
  //   return (
  //     <div className="create-dispatch">
  //       <div
  //         className="create-dispatch-height"
  //         onClick={() => actionPress(ChatActionType.CREATE_DISPATCH_NOTES)}
  //       >
  //         <div className="create-dispatch-button">
  //           <img
  //             alt="add-circle"
  //             src={SHARED_SVGS.AddCircle}
  //             width="12px"
  //             height="12px"
  //             style={{ marginTop: '2px' }}
  //           />
  //           <span
  //             style={{
  //               fontSize: '16px',
  //               lineHeight: '16px',
  //               ...theme.fontConfig.semiBold,
  //               color: '#33A7E8',
  //             }}
  //           >
  //             Create Dispatch
  //           </span>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // };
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
          right={[
            'search',
            'columns',
            'filter',
            'other',
            'break',
            'pagination',
          ]}
          heading={{ text: 'Dispatch Note', fontSize: 16 }}
          pagination={{
            startRecord: 0,
            endRecord: 0,
            totalRecords: 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: 20,
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.customers,
              ListInputItemOptions.criteria,
              ListInputItemOptions.priceListStatus,
            ],
          }}
          search={{
            handleKeyEnter: () => {},
            searchData: [],
            placeholderText: 'Search by Name, Code',
          }}
          // extraJSXElements={[<CreatePriceList />]}
        />
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <AllInclusiveTable
          columns={columns}
          data={getColumnData() || []}
          wrapperClassName={'fixActionColumn'}
        />
      </div>
      <DispatchNoteDetailDrawer
        dispatchId={selectedId}
        open={isOpenDeatilsDrawer}
        onClose={() => setIsOpenDeatilsDrawer(!isOpenDeatilsDrawer)}
      />
    </div>
  );
};

export default DispatchNoteTableScreen;
