import React from 'react';
import { PaymentDetails } from './hooks/chat-action-accept-payment';

import {
  LoadingSpinner,
  SHARED_SVGS,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { Skeleton } from '@mui/material';
import { COMMS_SVGS } from '../../../assets';
import { ChatActionType, FileUploadOutput } from '@zonofi/common';
import { ActionDrawer, PaymentModeEnum } from '@zonofi/seller-rtk-store';
import GetString from '../create-dispatch-note/components/getString';
import { ZoDateTimePicker, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';

interface OrderNumbers {
  refOrderNumber: string;
  orderId: number;
  orderValue: string;
  orderDate: string;
}

const MediaPreview = ({
  files,
  handleRemoveFile,
  isFileLoading,
}: {
  files: FileUploadOutput[];
  handleRemoveFile: (index: number) => any;
  isFileLoading: boolean;
}) => {
  return files?.map((file, index) => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          borderRadius: 5,
          marginTop: 10,
          marginRight: 10,
        }}
        className="payment-media-preview"
      >
        <COMMS_SVGS.XCircleIcon
          className="payment-media-remove"
          onClick={() => {
            handleRemoveFile(index);
          }}
        />
        {file?.file?.type.startsWith('image') ? (
          <div
            style={{
              backgroundImage: `url(${file?.uri})`,
              height: '100%',
              width: '100%',
              borderRadius: 5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundSize: 'cover',
            }}
          >
            <div style={{ marginTop: -20 }}>
              {isFileLoading && <LoadingSpinner size={'small'} />}
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <COMMS_SVGS.FileBlue className="payment-media-preview-file" />
          </div>
        )}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: 10,
            display: 'flex',
            background: colors.white.color,
            borderTop: '1px solid #BFC0C2',
            borderBottomLeftRadius: 5,
            borderBottomRightRadius: 5,
            alignItems: 'center',
          }}
        >
          <div style={{ paddingRight: 5 }}>
            <COMMS_SVGS.FileBlue />
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <GetString
              text={
                file?.name?.length > 10
                  ? file?.name?.substring(0, 13) + '...'
                  : file?.name
              }
              fontSize="14px"
            />

            <GetString
              text={`Payment • 
                ${
                  file?.file?.type ===
                  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                    ? 'Excel'
                    : file?.file?.type?.replace(/(.*)\//g, '')?.toUpperCase()
                }`}
              fontSize="10px"
              fontColor="#808285"
            />
          </div>
        </div>
      </div>
    );
  });
};

const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginLeft: marginLeft || '8px', cursor: 'pointer' }}
    />
  );
};

const getContent = (title: string, value: any) => {
  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        width: '50%',
      }}
    >
      <GetString text={title} fontColor="#8C8C8C" fontSize="12px" />
      <GetString text={value} fontSize="14px" style={{ marginTop: 0 }} />
    </div>
  );
};

export const ChatActionCreateAndEditPaymentForm: React.FC<{
  isPaymentEdit: boolean;
  onChange: (key: string, val: any) => void;
  paymentDetails: PaymentDetails;
  errorInput: string;
  onUpload: () => any;
  uploadedFiles: FileUploadOutput[];
  handleRemoveFile: (index: number) => any;
  uploadError: string;
  isFileLoading: boolean;
  isPaymentIsGettingParsing: boolean;
  actionDrawer: ActionDrawer;
}> = ({
  onChange,
  errorInput,
  onUpload,
  uploadedFiles,
  handleRemoveFile,
  uploadError,
  isFileLoading,
  isPaymentIsGettingParsing,
  isPaymentEdit,
  paymentDetails,
  actionDrawer,
}) => {
  return (
    <div
      style={{
        marginBottom: 24,
        paddingRight: 12,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        overflow: 'auto',
        paddingLeft: 12,
        ...(actionDrawer?.type === ChatActionType.UPLOAD_PAYMENT
          ? {}
          : { height: '80vh' }),
      }}
    >
      {actionDrawer?.type === ChatActionType.UPLOAD_PAYMENT && (
        <div
          style={{
            borderRadius: 8,
            border: '1px solid #DCDFE4',
            boxShadow: '0px 0px 4px #0000001A',
            padding: 12,
            backgroundColor: 'white',
            marginTop: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              overflow: 'auto',
            }}
          >
            <GetString text="Payment Receipt*" fontSize="14px" />
            {isPaymentEdit &&
              GetString({
                text: 'Upload your document here. Accepted file formats PNG, JPEG & PDF. Maximum file size: 5MB.',
                fontSize: '12px',
              })}

            {errorInput === 'uploadPayment' && (
              <GetString
                text="Please upload Payment"
                fontSize="14px"
                style={{ marginTop: 5 }}
                fontColor={colors.persianRed.color}
              />
            )}

            {uploadError?.length !== 0 && (
              <GetString
                text={uploadError}
                fontSize="14px"
                style={{ marginTop: 5 }}
                fontColor={colors.persianRed.color}
              />
            )}
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 8,
                backgroundColor: '#DCF0FB',
                border: '1px dashed #56B6EC',
                borderRadius: 4,
                marginTop: 2,
                marginRight: 10,
                cursor: 'pointer',
                marginBottom: 25,
              }}
              className="payment-media-preview"
              onClick={() => {
                onUpload();
              }}
            >
              <div className="sub-uploadImage-text">
                <img
                  src={SHARED_SVGS.UploadIconBlue}
                  style={{ margin: 'auto' }}
                  width={13}
                  height={13}
                  alt=""
                />
                <GetString
                  text="Upload file"
                  fontSize="16px"
                  style={{ marginTop: 10 }}
                  fontColor="#32A7E8"
                />
              </div>
            </div>

            <div>
              {MediaPreview({
                files: uploadedFiles,
                handleRemoveFile: handleRemoveFile,
                isFileLoading: isFileLoading,
              })}
            </div>
          </div>
        </div>
      )}

      <div
        style={{
          borderRadius: 8,
          border: '1px solid #DCDFE4',
          boxShadow: '0px 0px 4px #0000001A',
          padding: 12,
          backgroundColor: 'white',
          marginTop: 10,
        }}
      >
        <div
          style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}
        >
          <GetString
            text="Payment Details"
            fontSize="14px"
            fontStyle="semibold"
          />
          {isPaymentEdit && (
            <GetString
              text="The information below will be auto-filled after uploading the payment proof. 
You can also edit it manually if needed."
              fontSize="12px"
              fontColor={'#8C8C8C'}
              style={{ marginTop: 0 }}
            />
          )}
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: 12,
          }}
        >
          {isPaymentIsGettingParsing ? (
            <>
              {' '}
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '16px' }}
                width={490}
                height={50}
              />
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '16px' }}
                width={490}
                height={50}
              />
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '16px' }}
                width={490}
                height={50}
              />
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '16px' }}
                width={490}
                height={50}
              />
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '16px' }}
                width={490}
                height={50}
              />
              <Skeleton
                variant="rectangular"
                sx={{ marginTop: '16px' }}
                width={490}
                height={120}
              />{' '}
            </>
          ) : isPaymentEdit ? (
            <div>
              <ZoSelect
                title="Payment Mode"
                value={paymentDetails?.paymentMode}
                options={Object.keys(PaymentModeEnum)?.map((option, index) => ({
                  value: option,
                  label: Object.fromEntries(Object.entries(PaymentModeEnum))[
                    option
                  ],
                }))}
                placeholder="Select"
                onSelectValue={(value) => {
                  onChange('paymentMode', value);
                }}
                singleSelect={true}
                required={true}
                disabled={false}
                customInputStyle={{ marginBottom: '16px' }}
              />
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  ...globalStyles.mB16,
                }}
              >
                <div style={{ ...globalStyles.mR10, width: '95%' }}>
                  <ZoDateTimePicker
                    title={'Payment Date and Time'}
                    label={''}
                    error={false}
                    onChange={(val) => {
                      onChange('paymentDate', val);
                    }}
                    value={paymentDetails?.paymentDate ?? ''}
                    placeholder="Select"
                    endAdornment={getImageIcon(
                      SHARED_SVGS.CalendarIcon,
                      '0px',
                      '15px'
                    )}
                    disablePast={false}
                    isRequired
                    inputFieldProps={{ padding: '8px 10px' }}
                    dateFeildStyleProps={{ padding: '8px 10px' }}
                  />
                </div>

                <ZoInputText
                  name="Payment Amount"
                  title="Payment Amount"
                  value={paymentDetails?.paymentMode}
                  inputFieldProps={{
                    name: 'Payment Amount',
                    value: paymentDetails?.paymentAmount,
                    onChange: (e) => onChange('paymentAmount', e.target.value),
                    type: 'text',
                  }}
                  inputType={'number'}
                  placeholder="Enter"
                  startAdornment={
                    <div
                      style={{
                        display: 'flex',
                        ...globalStyles.flexRowAlCenter,
                      }}
                    >
                      <img
                        src={SHARED_SVGS.Rupee}
                        style={{ width: 20, height: 13, ...globalStyles.mR4 }}
                      />
                      <div
                        style={{
                          backgroundColor: '#D9D9D9',
                          height: '100%',
                          width: 1,
                        }}
                      />
                    </div>
                  }
                  required={true}
                  onFocus={() => {}}
                  onBlur={() => {}}
                />
              </div>
              <div style={{ ...globalStyles.mB16 }}>
                <ZoInputText
                  name="Bank Transaction ID"
                  title="Bank Transaction ID"
                  value={paymentDetails?.paymentMode}
                  inputFieldProps={{
                    name: 'Bank Transaction ID',
                    value: paymentDetails?.bankTransactionId,
                    onChange: (e) =>
                      onChange('bankTransactionId', e.target.value),
                    type: 'text',
                  }}
                  placeholder="Enter"
                  required={true}
                  onFocus={() => {}}
                  onBlur={() => {}}
                />
              </div>
              <div style={{ ...globalStyles.mB16 }}>
                <ZoInputText
                  name="UPI ID"
                  title="UPI ID"
                  value={paymentDetails?.paymentMode}
                  inputFieldProps={{
                    name: 'UPI ID',
                    value: paymentDetails?.upiId,
                    onChange: (e) => onChange('upiId', e.target.value),
                    type: 'text',
                  }}
                  placeholder="Enter"
                  required={true}
                  onFocus={() => {}}
                  onBlur={() => {}}
                />
              </div>
              <div style={{ ...globalStyles.mB16 }}>
                <ZoInputText
                  name="UPI Transaction ID"
                  title="UPI Transaction ID"
                  value={paymentDetails?.paymentMode}
                  inputFieldProps={{
                    name: 'UPI Transaction ID',
                    value: paymentDetails?.upiTransactionId,
                    onChange: (e) =>
                      onChange('upiTransactionId', e.target.value),
                    type: 'text',
                  }}
                  placeholder="Enter"
                  required={true}
                  onFocus={() => {}}
                  onBlur={() => {}}
                />
              </div>
            </div>
          ) : (
            <div>
              {getContent('Payment Mode', paymentDetails?.paymentMode)}
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                }}
              >
                {getContent(
                  'Payment Date and Time',
                  !_.isEmpty(paymentDetails?.paymentDate)
                    ? paymentDetails?.paymentDate?.format('YYYY-MM-DD')
                    : ''
                )}
                {getContent('Payment Amount*', paymentDetails?.paymentAmount)}
              </div>
              {getContent(
                'Bank Transaction ID*',
                paymentDetails?.bankTransactionId
              )}
              {getContent('UPI ID*', paymentDetails?.upiId)}
              {getContent(
                'UPI Transaction ID*',
                paymentDetails?.upiTransactionId
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
