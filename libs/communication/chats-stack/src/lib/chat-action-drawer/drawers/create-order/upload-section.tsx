import React, { useState } from 'react';
import './create-order.scss';
import {
  colors,
  getDocumentAsync,
  getFileSize,
  SHARED_SVGS,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { Avatar } from '../../../avatar';
import {
  closeChatActionDrawer,
  dispatch,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface fileData {
  uri: string;
  type: string;
  data: any;
}

const CreateOrderUpload = () => {
  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
  });
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [error, setError] = useState('');
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result) => {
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
  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const ALLOWED_MIME_TYPES = ['text/csv'];

  const checkIsValidFile = (file: File | any) => {
    if (!ALLOWED_MIME_TYPES.includes(file.type)) return false;
    const fileNameParts = file.name.split('.');
    if (fileNameParts.length === 2) return true;
    const regex = /^(?=.*[0-9\s/-])[a-zA-Z0-9\s/-]+$/;
    const valid = regex.test(fileNameParts[fileNameParts.length - 2]);
    return valid;
  };

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
  };

  React.useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFileDetails)) {
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

  const getTextPair = ({ text1, text2 }) => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '14px',
            color: '#1D1D22',
          }}
        >
          {text1}
        </span>
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '12px',
            color: '#676769',
          }}
        >
          {text2}
        </span>
      </div>
    );
  };
  return (
    <>
      <div className="create-order-header">
        <div className="create-order-title">
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '12px',
              color: '#676769',
            }}
          >
            Create Order for
          </span>
          <span style={{ display: 'flex', alignItems: 'center' }}>
            <Avatar
              size="x_mini"
              title={channelName}
              fontClass="NA"
              id={id}
              emoji={emojiId}
            />
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '16px',
                color: '#1D1D22',
              }}
            >
              {' '}
              {` ${channelName}`}{' '}
            </span>
          </span>
        </div>
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={onCloseDrawer}
          style={{ cursor: 'pointer' }}
        />
      </div>
      <div
        className="create-order-upload"
        style={{ borderRight: '1px solid #DFE0E0' }}
      >
        <div className="create-order-header">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '16px',
                color: '#1D1D22',
              }}
            >
              Upload csv file / Input product list
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '12px',
                color: '#676769',
              }}
            >
              Upload a CSV file containing the product list and quantities you
              want to order, or use the input text option to place your order.
            </span>
          </div>
          <img alt="img" src={SHARED_SVGS.CheveronDown} />
        </div>
        {false && (
          <>
            <div className="create-order-divider" />
            <div style={{ display: 'flex', gap: '24px', padding: '20px 0px' }}>
              <div
                style={{
                  paddingRight: '24px',
                  borderRight: '1px solid #DFE0E0',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  {getTextPair({
                    text1: 'Upload CSV file',
                    text2:
                      'File containing the product list and quantities. File type CSV only',
                  })}
                </div>
                <div
                  className="create-order-upload-csv"
                  onClick={() => !fileUploaded && openFileSelector()}
                >
                  <img
                    alt="upload"
                    src={SHARED_SVGS.UploadFileIcon}
                    color="red"
                  />
                  <span
                    style={{
                      ...theme.fontConfig.semiBold,
                      fontSize: '14px',
                      color: '#32A7E8',
                    }}
                  >
                    {fileUploaded
                      ? uploadedFileDetails?.name
                      : `Upload product list`}
                  </span>
                  {fileUploaded && (
                    <>
                      <span>
                        <span
                          style={{
                            ...theme.fontConfig.italic,
                            fontSize: '12px',
                            color: '#808285',
                          }}
                        >
                          {`${fileSize?.size} ${fileSize.unit}`}
                        </span>{' '}
                        <span
                          style={{
                            ...theme.fontConfig.italic,
                            fontSize: '12px',
                            color: error ? '#EA0500' : '#6BBE4D',
                          }}
                        >
                          {' '}
                          - Uploaded
                        </span>{' '}
                        {error && (
                          <span
                            style={{
                              ...theme.fontConfig.italic,
                              fontSize: '12px',
                              color: '#EA0500',
                            }}
                          >
                            Error- File format not supported
                          </span>
                        )}
                      </span>
                      <span
                        style={{
                          ...theme.fontConfig.semiBold,
                          fontSize: '12px',
                          color: '#32A7E8',
                        }}
                        onClick={() => cancelUpload()}
                      >
                        Cancel Upload
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '16px',
                  }}
                >
                  {getTextPair({
                    text1: 'Input product list',
                    text2: 'Type the product list and quantities with “-“',
                  })}
                </div>
                <textarea
                  placeholder="Please enter the products, separating each one with a comma ( , )."
                  className="create-order-text-area"
                />
              </div>
            </div>
            <button className="create-order-button">Create Order</button>
          </>
        )}
      </div>
    </>
  );
};

export default CreateOrderUpload;
