import React, { useContext, useMemo, useState, useRef } from 'react';
import {
  ThemeContext,
  SHARED_SVGS,
  globalStyles,
  Strings,
  getDocumentAsync,
  getFileSize,
  colors,
} from '@zonofi/shared';
import {
  useAppSelector,
  getCurrentChannel,
  dispatch,
  closeChatActionDrawer,
  getChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import { ChatDetailsHeader } from './chat-details-header';
import { DrawerWrapper } from '../../drawer-wrapper';
import { checkIsValidFile } from '@zonofi/common';
import './create-campaigns.scss';
import _ from 'lodash';
import Draggable from 'react-draggable';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

interface ChatDrawerForCreateCampaign {}

interface fileData {
  uri: string;
  type: string;
  data: any;
}

export const ChatDrawerForCreateCampaign: React.FC<
  ChatDrawerForCreateCampaign
> = () => {
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const [searchActive, setSearchActive] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [error, setError] = useState('');
  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
  });
  const imageRef = useRef(null);

  const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

  React.useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFileDetails, ALLOWED_MIME_TYPES)) {
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
    setSearchActive(false);
    setSearchKey('');
  };
  const data = ['dw'];

  const renderEmptyView = () => {
    return (
      <main className="empty-container">
        <ChatDetailsHeader onClose={onCloseActionDrawer} />
        <div className="empty-campaigns-container">
          <div className="heading" style={theme.fontConfig.semiBold}>
            No campaign yet!
          </div>
          <div className="description" style={theme.fontConfig.regular}>
            No campaign has been created yet. Please create a campaign and send
            it to the customer.
          </div>
          <div
            className="create-button comms-font-size-regular"
            style={theme.fontConfig.semiBold}
          >
            Create Campaign
          </div>
        </div>
      </main>
    );
  };
  const renderUploadButton = () => {
    const openFileSelector = () => {
      getDocumentAsync({})
        .then((result: any) => {
          const file = result?.output[0].file;
          setFileData({
            uri: result?.output[0].uri as string,
            type: result?.output[0].file.type,
            data: result?.output[0].data,
          });
          setUploadedFileDetails(file);
          setFileUploaded(true);
        })
        .catch((err) => {
          console.log('err: ', err);
        });
    };

    return fileUploaded ? (
      <div className="uploaded-container">
        {!_.isEmpty(error) ? (
          <>
            <div
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.mB6,
              }}
              className="comms-font-size-regular"
            >
              {uploadedFileDetails?.name}
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
              }}
            >
              <div
                style={{ ...{ color: '#9295A5' }, ...theme.fontConfig.italic }}
              >
                {`${fileSize.size} ${fileSize.unit} - `}
              </div>
              <div
                style={{
                  ...{ color: '#9295A5' },

                  ...{
                    ...theme.fontConfig.italic,
                    color: !_.isEmpty(error)
                      ? theme.status.danger
                      : theme.status.success,
                  },
                }}
              >
                {error}
              </div>
            </div>
            <div
              style={{
                backgroundColor: !_.isEmpty(error)
                  ? theme.status.danger
                  : theme.status.success,
                height: 3,
                borderRadius: 5,
                width: 150,
                alignSelf: 'center',
                marginTop: 10,
                marginBottom: 10,
              }}
            />
            <div
              style={{
                ...theme.fontConfig.bold,
                color: colors.vividSkyBlue.color,
                fontSize: 14,
              }}
              onClick={() => openFileSelector()}
            >
              Reupload File
            </div>
          </>
        ) : (
          <div
            ref={imageRef}
            style={{
              position: 'relative',
            }}
          >
            <TransformWrapper
              initialScale={1}
              minScale={0.5}
              maxScale={3}
              limitToBounds={false}
              doubleClick={{ disabled: true }}
            >
              {({ zoomIn, zoomOut, resetTransform, ...rest }) => (
                <>

                  <TransformComponent>
                    <img
                      src={fileData?.uri}
                      alt="Draggable Zoomable"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        cursor: 'grab',
                      }}

                      draggable={true}
                    />
                  </TransformComponent>
                  <div className="zoom-container">
                    <div className="zoom-button" onClick={() => zoomOut()}>
                      <img src={SHARED_SVGS.MinusIcon} alt="" />
                    </div>

                    <div className="zoom-button" onClick={() => zoomIn()}>
                      <img src={SHARED_SVGS.IconPlus} alt="" />
                    </div>
                    {/* <button onClick={() => resetTransform()}>Reset</button> */}
                  </div>
                </>
              )}
            </TransformWrapper>
          </div>
        )}
      </div>
    ) : (
      // cancelUpload();
      <div
        className="upload-container"
        onClick={() => {
          openFileSelector();
        }}
      >
        <img
          src={SHARED_SVGS.UploadFileIcon}
          alt=""
          style={{ ...globalStyles.mR8 }}
        />
        <div
          style={{
            ...theme.fontConfig.regular,
          }}
          className="comms-font-size-regular"
        >
          Upload image
        </div>
      </div>
    );
  };

  return (
    <DrawerWrapper open={actionDrawer.open} onClose={onCloseActionDrawer}>
      {data?.length > 0 ? (
        <main className="chat-drawer-main create-campaign-container">
          <ChatDetailsHeader onClose={onCloseActionDrawer} />
          <div className="create-campaign-container">
            <div className="header-section">
              <div className="header-content">
                <div className="back-icon" onClick={() => {}}>
                  <img src={SHARED_SVGS.LeftArrow} alt="" />
                </div>
                <div className="title" style={theme.fontConfig.semiBold}>
                  Create Campaign
                </div>
              </div>
            </div>
            <div className="content-section">
              <div
                className="comms-font-size-regular"
                style={theme.fontConfig.semiBold}
              >
                Campaign Details
              </div>
              <div className="content-container">
                <div className="content-left-container">
                  <div
                    style={{
                      ...theme.fontConfig.semiBold,
                      ...globalStyles.font12,
                      ...globalStyles.mB8,
                    }}
                  >
                    Campaign Image
                  </div>
                  <div
                    style={{
                      ...theme.fontConfig.regular,
                      ...globalStyles.font12,
                      color: '#676769',
                    }}
                  >
                    {Strings.CAMPAIGN_FILE_FORMAT_TEXT}
                  </div>
                  {renderUploadButton()}
                </div>
              </div>
            </div>
          </div>
        </main>
      ) : (
        renderEmptyView()
      )}
    </DrawerWrapper>
  );
};
