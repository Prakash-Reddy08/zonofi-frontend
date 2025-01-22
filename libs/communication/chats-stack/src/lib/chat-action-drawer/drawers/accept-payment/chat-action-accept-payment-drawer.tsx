import React from 'react';
import {
  colors,
} from '@zonofi/shared';

import { Drawer } from '@mui/material';
import { ChatActionCreateAndEditPaymentForm } from './chat-action-create-and-edit-payment-form';
import { COMMS_SVGS } from '../../../assets';
import './chat-action-accept-payment.scss';
import _ from 'lodash';
import { UploadToS3, ChatActionType } from '@zonofi/common';
import { Toast } from '@zonofi/seller-design-system';
import { useAcceptPayment } from './hooks/chat-action-accept-payment';

export const ChatActionAcceptPaymentDrawer: React.FC = () => {
  const {
    theme,
    actionDrawer,
    workspaceId,
    isPaymentEdit,
    setIsPaymentEdit,
    paymentDetails,
    onChange,
    isPaymentIsGettingParsing,
    toastMsg,
    setToastMsg,
    isLoading,
    uploadError,
    errorInput,
    cancelUpload,
    handleRemoveFile,
    onUpload,
    onClosePaymenteDrawer,
    uploadedFiles
  } = useAcceptPayment();

  return (
    <Drawer
      open={actionDrawer?.open}
      onClose={(e, reason) => {}}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
      ModalProps={{
        sx: { zIndex: 999999999 },
        onBackdropClick: () => {},
      }}
      id="chat-drawer-root"
    >
      <div className="chat-drawer-main">
        <div className="header" style={{ height: 40 }}>
          <div className="title">
            <div>
              {actionDrawer?.type === ChatActionType.CREATE_PAYMENT ? (
                <div
                  className="comms-font-size-medium"
                  style={{ ...theme.fontConfig.semiBold }}
                >
                  Upload Payment
                </div>
               ) : (
                <div
                  className="comms-font-size-medium"
                  style={{ ...theme.fontConfig.semiBold }}
                >
                  Review and Accept Payment
                </div>
              )}
            </div>
          </div>
          <div className="dispatch-note-reset-btn">
            <COMMS_SVGS.CloseCross
              color={colors.gray.primary}
              onClick={onClosePaymenteDrawer}
              style={{ width: '16px', height: '16px', cursor: 'pointer' }}
            />
          </div>
        </div>
        <ChatActionCreateAndEditPaymentForm
          isPaymentEdit={isPaymentEdit}
          errorInput={errorInput}
          paymentDetails={paymentDetails}
          onChange={onChange}
          onUpload={onUpload}
          uploadedFiles={uploadedFiles}
          handleRemoveFile={handleRemoveFile}
          uploadError={uploadError}
          isFileLoading={isPaymentIsGettingParsing}
          isPaymentIsGettingParsing={isPaymentIsGettingParsing}
        />
      </div>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </Drawer>
  );
};
