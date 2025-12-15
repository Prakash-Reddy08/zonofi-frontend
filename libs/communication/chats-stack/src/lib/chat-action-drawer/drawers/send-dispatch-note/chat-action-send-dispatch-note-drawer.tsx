import React from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { DrawerHeader } from '../drawer-header';
import { SendDispatchNoteDetails } from './components/SendDispatchNoteDetails';
import { useSendActionNoteDrawer } from './components/useSendActionNoteDrawer';
import { ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../assets';
import { MessageType } from '@zonofi/common';
interface ChatDrawerForDispatchProps {
  publishMessage: (type: MessageType, data: any, text?: string) => void;
}

export const ChatActionSendDispatchNotesDrawer: React.FC<
  ChatDrawerForDispatchProps
> = ({ publishMessage }) => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { theme } = React.useContext(ThemeContext);
  const { open } = actionDrawer;
  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const {
    dispatchNoteData,
    columns,
    getColumnData,
    selectedOptions,
    sendInvoiceAction,
    fetchDispatchListResponse,
    setDateSelectionRange,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    openCalender,
    setOpenCalender,
    dateSelectionRange,
    fetchDispatchList,
  } = useSendActionNoteDrawer({ publishMessage });

  const renderDispacthFooter = () => {
    return (
      <div className="action-footer" style={{ margin: '0px' }}>
        <div className="action-bar">
          <span className="selected-text" style={theme.fontConfig.regular}>
            {`${selectedOptions.length} Disptach Note Selected`}
          </span>
          <button
            style={theme.fontConfig.regular}
            onClick={() => sendInvoiceAction()}
          >
            Send Dispatch Note
            <COMMS_SVGS.RightArrow />
          </button>
        </div>
      </div>
    );
  };

  return (
    <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
      <div
        className="chat-drawer-main"
        style={{ overflow: 'hidden', backgroundColor: '#ecf0f4' }}
      >
        <DrawerHeader
          onCloseActionDrawer={onCloseActionDrawer}
          action={actionDrawer?.type || ''}
        />
        <div className="divider" />
        <div
          className="contents"
          style={{
            padding: '20px 24px',
            margin: '0px',
            // background: 'white',
          }}
        >
          <SendDispatchNoteDetails
            dispatchNoteData={dispatchNoteData}
            columns={columns}
            getColumnData={getColumnData}
            fetchDispatchListResponse={fetchDispatchListResponse}
            setDateSelectionRange={setDateSelectionRange}
            pageNo={pageNo}
            setPageNo={setPageNo}
            pageSize={pageSize}
            setPageSize={setPageSize}
            openCalender={openCalender}
            setOpenCalender={setOpenCalender}
            dateSelectionRange={dateSelectionRange}
            fetchDispatchList={fetchDispatchList}
          />
        </div>
        {selectedOptions.length > 0 && renderDispacthFooter()}
      </div>
    </DrawerWrapper>
  );
};
