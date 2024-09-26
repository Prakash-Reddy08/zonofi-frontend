import React, { useContext } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  dispatch,
  ListInputItemOptions,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  DispatchNoteDetailDrawer,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import './dispatch-note-screen.scss';
import useDispatchNote from './hooks/useDispatchNote';
import GetString from './components/getString';
import moment from 'moment';
import GetStatus from './components/getStatus';

export const DispatchNoteTableScreen = () => {
  const { theme } = useContext(ThemeContext);
  const {
    pageNo,
    pageSize,
    selectedId,
    isOpenDeatilsDrawer,
    columns,
    dispatchNoteListRes,
    dispatchNoteData,
    workspace,
    dateSelectionRange,
    openCalender,
    setOpenCalender,
    setDateSelectionRange,
    getColor,
    onOpenDrawer,
    setPageNo,
    setPageSize,
    setIsOpenDeatilsDrawer,
    fetchDispatchNoteList,
  } = useDispatchNote();

  const getColumnData = () => {
    return dispatchNoteData.map((item) => ({
      awbLrDocketNo: {
        title: <GetString text={item.dispatchDocNumber} fontColor="#2C9AD9" />,
        isHyperLink: true,
        navigate: () => {
          onOpenDrawer(item.id);
        },
      },
      date: (
        <GetString
          text={moment(item.dispatchDate).format('DD/MM/YYYY')}
          fontColor="#414854"
        />
      ),
      transporter: <GetString text={item.transporterName || 'N/A'} />,
      status: (
        <GetStatus
          text={item.status}
          bgColor={getColor(item.status.toLocaleUpperCase()).bgColor}
          fontColor={getColor(item.status.toLocaleUpperCase()).fontColor}
        />
      ),
      phone: <GetString text={item.driverPhone || 'N/A'} />,
      customer: <GetString text={item.customerName || 'N/A'} showAvatar={true}/>,
      deliveryDate: (
        <GetString
          text={
            item.deliveryDate
              ? moment(item.deliveryDate).format('DD/MM/YYYY')
              : 'N/A'
          }
        />
      ),
      boxsWeight: (
        <GetString text={`${item.numOfBoxes} & ${item.totalWeightINKg}Kg`} />
      ),
    }));
  };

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
            'calendar',
            'break',
            'pagination',
          ]}
          heading={{ text: 'Dispatch Note', fontSize: 16 }}
          pagination={{
            pageNo: pageNo,
            setPageNo: setPageNo,
            startRecord: dispatchNoteListRes.data?.startRecord ?? 0,
            endRecord: dispatchNoteListRes.data?.endRecord ?? 0,
            totalRecords: dispatchNoteListRes.data?.totalRecords ?? 0,
            lastPage: Math.ceil(
              (dispatchNoteListRes?.data?.totalRecords || 0) / pageSize
            ),
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
          // filter={{
          //   listInputItemOptions: [
          //     ListInputItemOptions.cfa,
          //     ListInputItemOptions.customers,
          //     ListInputItemOptions.criteria,
          //     ListInputItemOptions.priceListStatus,
          //   ],
          // }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
          search={{
            handleKeyEnter: () => {},
            searchData: [],
            placeholderText: 'Search by Name, Code',
            onCancelSearch: () => {
              dispatch(updateSearchKey(''));
              fetchDispatchNoteList({ workspaceId: workspace.id });
            },
          }}
          // extraJSXElements={[<CreatePriceList />]}
        />
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {dispatchNoteListRes.isLoading ? (
          <div style={{ height: '100vh', display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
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
        )}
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
