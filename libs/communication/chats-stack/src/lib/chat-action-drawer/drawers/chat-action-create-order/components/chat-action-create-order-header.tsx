import {
  globalStyles,
  NewSwitchTabs,
  SHARED_SVGS,
  Theme,
  ThemeContext,
  Tooltip,
} from '@zonofi/shared';
import React, { useMemo, useState } from 'react';
import { COMMS_SVGS } from '../../../../assets';
import {
  OrderStatusEnum,
  getChatActionDrawer,
  getCurrentChannel,
  getSelectedCustomerDetails,
  useAppSelector,
  updateChatActionDrawer,
  dispatch,
  GroupSubTypeEnum,
} from '@zonofi/seller-rtk-store';
import { CreateOrderImageUploadHeader } from './create-order-image-upload-header/create-order-image-upload-header';
import { CurrentPage, FileDetails } from '../hooks/interface';
import { isEmpty } from 'lodash';
import { OrderStatusTags } from '@zonofi/commerce-common';
import Popup from 'reactjs-popup';

interface ChatActionCreateOrderHeaderProps {
  tabs: any[];
  tab: number;
  setTab: (val: number) => any;
  isMicrophonePopupVisible: boolean;
  closeMicrophonePopup: any;
  toggleMicrophonePopup: any;
  onCloseDrawer: () => void;
  onImageUploadSearch: () => void;
  onImageUploadClick: () => void;
  onCloseImageUpload: () => void;
  onUploadSelectedFile: () => void;
  onCancelUpload: () => void;
  fileDetails: FileDetails;
  isFileError: boolean;
  imageUploadOpen: boolean;
  isUploadingFile: boolean;
  refOrderNumber?: string;
  handleDownloadXLSX: () => void;
}

export const ChatActionCreateOrderHeader: React.FC<
  ChatActionCreateOrderHeaderProps
> = ({
  tabs,
  tab,
  setTab,
  isMicrophonePopupVisible,
  closeMicrophonePopup,
  toggleMicrophonePopup,
  onCloseDrawer,
  onImageUploadSearch,
  onImageUploadClick,
  onCloseImageUpload,
  onUploadSelectedFile,
  onCancelUpload,
  fileDetails,
  isFileError,
  imageUploadOpen,
  isUploadingFile,
  refOrderNumber,
  handleDownloadXLSX,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { orderStatus } = actionDrawer;
  const [open, setOpen] = useState(false);

  const currentPage: CurrentPage = useMemo(() => {
    const pathName = window.location.pathname;
    if (pathName.includes('customers/manual'))
      return CurrentPage.SEARCH_AND_ADD_PRODUCT;
    if (pathName.includes('/customers')) {
      return CurrentPage.CUSTOMERS_PAGE;
    }
    if (pathName.includes('/groups')) {
      return CurrentPage.GROUP_THREADS;
    }
    return CurrentPage.THREADS;
  }, []);

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
      case 'ORDER_SUBMITTED':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      case 'WaitingForCNF':
        return 'WAITING FOR CNF';
      default:
        return status?.toUpperCase();
    }
  };

  const channelTitle = useMemo(() => {
    return (
      selectedCustomer?.name ||
      currentChannel?.customerName ||
      currentChannel?.channelName ||
      currentChannel?.companyName ||
      ''
    );
  }, [currentChannel, selectedCustomer]);

  return (
    <div className="chat-action-create-order-header">
      {imageUploadOpen ? (
        <CreateOrderImageUploadHeader
          onImageUploadSearch={onImageUploadSearch}
          onCloseImageUpload={onCloseImageUpload}
          onUploadSelectedFile={onUploadSelectedFile}
          onCancelUpload={onCancelUpload}
          fileDetails={fileDetails}
          isFileError={isFileError}
          isUploadingFile={isUploadingFile}
        />
      ) : (
        <>
          <div className="headerleft_section">
            <div className="title">
              {actionDrawer.subType === 'addCustomerToGroup' && (
                <img
                  src={SHARED_SVGS.BackArrowLT}
                  alt="back"
                  style={{ cursor: 'pointer', height: 16 }}
                  onClick={() => {
                    dispatch(
                      updateChatActionDrawer({
                        ...actionDrawer,
                        customerId: '',
                        openCustomerSelectionDrawer: true,
                      })
                    );
                    // onCloseDrawer()
                  }}
                />
              )}
              <span className="head" style={theme.fontConfig.semiBold}>
                {[
                  OrderStatusEnum.DRAFT,
                  OrderStatusEnum.ADDING_ITEMS,
                  'Submitted',
                  OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
                  OrderStatusEnum.ORDER_SUBMITTED,
                ].includes(orderStatus || '')
                  ? `Edit Order - ${refOrderNumber}`
                  : `Create Order for "${channelTitle}"`}
              </span>
              {orderStatus && (
                <OrderStatusTags
                  orderStatus={getStatus(orderStatus || '')}
                  inList={false}
                  isBold={true}
                />
              )}
            </div>
            <div className="switch-tab-button-container">
              <NewSwitchTabs
                tabs={tabs}
                selectedTab={tab}
                setSelectedTab={setTab}
                tabButtonStyle={{
                  minWidth: 130,
                  marginRight: 15,
                  height: 40,
                }}
              />
            </div>
          </div>
          <div
            className="create-order-action-btn"
            style={theme.fontConfig.regular}
          >
            {/* <div className="microphone">
          {isMicrophonePopupVisible ? (
            <div className="microphone-popup">
              <div className="microphone-popup-content">
                <div className="left">
                  <span style={theme.fontConfig.semiBold}>Speak Now</span>
                </div>
                <div className="middle">
                  <span className="speakerImg">
                    <COMMS_SVGS.MicrophoneIcon
                      style={{ width: '48px', height: '48px' }}
                    />
                  </span>
                  <span style={theme.fontConfig.semiBold}>Listening...</span>
                </div>
                <div className="right" onClick={closeMicrophonePopup}>
                  <COMMS_SVGS.CloseCross
                    style={{
                      cursor: 'pointer',
                      width: '16px',
                      height: '16px',
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <span className="microphoneIcon">
              <COMMS_SVGS.Microphone
                style={{
                  cursor: 'pointer',
                  width: '24px',
                  height: '24px',
                }}
                onClick={toggleMicrophonePopup}
              />
            </span>
          )}
        </div> */}
            <Tooltip title="Image Upload">
              <div className="image-upload">
                <COMMS_SVGS.AddImage
                  style={
                    {
                      // cursor: 'pointer',
                      // width: '24px',
                      // height: '24px',
                    }
                  }
                  onClick={onImageUploadClick}
                />
              </div>
            </Tooltip>
            <Popup
              onOpen={() => setOpen(true)}
              onClose={() => setOpen(false)}
              trigger={
                <div className={`workbook-shortcuts ${open ? 'active' : ''}`}>
                  <img src={SHARED_SVGS.KeyboardShortcut} width={24} />
                </div>
              }
              position={'bottom right'}
              on={['hover', 'click']}
              offsetX={5}
              offsetY={-2}
              className="workbook-shortcuts-popup"
            >
              <div className="workbook-shortcuts-popup-content-header">
                <img
                  src={SHARED_SVGS.KeyboardShortcut}
                  width={20}
                  height={20}
                />
                <div className="primary-font-semibold seller-font-size-sub-heading">
                  Keyboard Shortcuts
                </div>
              </div>
              <div className="workbook-shortcuts-popup-content-shortcut primary-font-regular seller-font-size-medium">
                <COMMS_SVGS.EnterKey width={12} height={12} />
                <span className="primary-font-semibold">Enter</span> to replace
              </div>
              <div className="workbook-shortcuts-popup-content-shortcut primary-font-regular seller-font-size-medium">
                <COMMS_SVGS.UpArrowKey width={12} height={12} />
                <COMMS_SVGS.DownArrowKey width={12} height={12} />
                <COMMS_SVGS.RightArrowKey width={12} height={12} />
                <COMMS_SVGS.LeftArrowKey width={12} height={12} />
                <span className="primary-font-semibold">Arrow</span> to move
                cells
              </div>
              <div className="workbook-shortcuts-popup-content-shortcut primary-font-regular seller-font-size-medium">
                <COMMS_SVGS.DeleteKey width={12} height={12} />
                <span className="primary-font-semibold">Del</span> to remove
              </div>
              <div className="workbook-shortcuts-popup-content-shortcut primary-font-regular seller-font-size-medium">
                <COMMS_SVGS.EscapeKey width={12} height={12} />
                <span className="primary-font-semibold">Escape</span> to close
              </div>
            </Popup>
            <div className="separator"></div>
            <Tooltip title="Download">
              <div className="download" onClick={handleDownloadXLSX}>
                <COMMS_SVGS.DownloadBlackComponent />
              </div>
            </Tooltip>
            <Tooltip title="Close">
              <div className="close" onClick={onCloseDrawer}>
                <COMMS_SVGS.CloseCross
                // color={colors.gray.primary}
                // style={{ cursor: 'pointer' }}
                />
              </div>
            </Tooltip>
          </div>
        </>
      )}
    </div>
  );
};

interface InputFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  theme: Theme;
  placeholder?: string;
  inputRef?: React.RefObject<HTMLInputElement>;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  onPressEnter?: () => void;
}

const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  theme,
  placeholder,
  inputRef,
  onKeyDown,
  onPressEnter,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#DCDFE4',
        borderStyle: 'solid',
        alignItems: 'center',
        padding: '8px 12px',
        width: '100%',
      }}
    >
      <COMMS_SVGS.Search
        style={{ width: '20px', height: '20px', marginRight: '8px' }}
      />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        onKeyUp={(e) => {
          if (e.key === 'Enter') {
            onPressEnter && onPressEnter();
          }
        }}
        placeholder={placeholder}
        style={{
          border: 'none',
          width: '100%',
          background: 'inherit',
          ...theme.fontConfig.regular,
        }}
        className="comms-font-size-small"
      />
      {value && (
        <COMMS_SVGS.CloseCross
          style={{
            width: '12px',
            height: '12px',
            cursor: 'pointer',
            color: '#ffffff',
            background: '#8c8c8c',
            padding: '4px',
            borderRadius: '50px',
          }}
          onClick={() =>
            onChange({
              target: { value: '' },
            } as React.ChangeEvent<HTMLInputElement>)
          }
        />
      )}
    </div>
  );
};
