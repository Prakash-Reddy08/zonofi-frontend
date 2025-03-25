import React from 'react';
import { colors, globalStyles } from '@zonofi/shared';

import { Drawer } from '@mui/material';
import { ChatActionCreateAndEditPaymentForm } from './chat-action-create-and-edit-payment-form';
import { COMMS_SVGS } from '../../../assets';
import './chat-action-accept-payment.scss';
import _ from 'lodash';
import { UploadToS3, ChatActionType } from '@zonofi/common';
import { Toast } from '@zonofi/seller-design-system';
import { useAcceptPayment } from './hooks/chat-action-accept-payment';
import Icon from 'react-native-easy-icon';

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
    uploadedFiles,
    onPaymentAction,
    savePaymentDetails,
    isUploadDisabled,
    fieldPaymentModeMapping,
  } = useAcceptPayment();

  return (
    <Drawer
      open={actionDrawer?.open}
      onClose={onClosePaymenteDrawer}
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
              {actionDrawer?.type === ChatActionType.UPLOAD_PAYMENT ? (
                <div
                  className="comms-font-size-medium"
                  style={{ ...theme.fontConfig.semiBold }}
                >
                  Create Payment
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
          actionDrawer={actionDrawer}
          //@ts-ignore
          fieldPaymentModeMapping={fieldPaymentModeMapping}
        />
        <div className="action-footer">
          <div className="action-bar">
            {actionDrawer?.type === ChatActionType.UPLOAD_PAYMENT ? (
              <>
                <div></div>
                <div
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcCenter,
                    backgroundColor: isUploadDisabled ? '#999' : '#32A7E8',
                    cursor: isUploadDisabled ? 'default' : 'pointer',
                  }}
                  onClick={() => {
                    if (!isUploadDisabled) {
                      savePaymentDetails({ isEdit: false });
                      onClosePaymenteDrawer();
                    }
                  }}
                  className="action-button comms-font-size-regular"
                >
                  <span>Create Payment</span>
                  <Icon
                    type={'font-awesome'}
                    name={'arrow-circle-right'}
                    color={'white'}
                    size={16}
                    style={{ marginLeft: 4, marginTop: 3 }}
                  />
                </div>
              </>
            ) : isPaymentEdit ? (
              <>
                <div
                  className="button-inline button-outline-reject secondary comms-font-size-regular"
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcCenter,
                    width: '50%',
                    ...globalStyles.mR10,
                  }}
                  onClick={() => {
                    setIsPaymentEdit(false);
                    onClosePaymenteDrawer();
                  }}
                >
                  <span>Cancel Edit</span>
                </div>
                <div
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenterJcCenter,
                    width: '50%',
                  }}
                  onClick={() => {
                    savePaymentDetails({ isEdit: true });
                    onClosePaymenteDrawer();
                  }}
                  className="action-button comms-font-size-regular"
                >
                  <span>Save and Accept</span>
                </div>
              </>
            ) : (
              <>
                <div
                  className="button-inline button-outline secondary comms-font-size-regular"
                  style={{
                    ...theme.fontConfig.semiBold,
                  }}
                  onClick={() => {
                    setIsPaymentEdit(true);
                  }}
                >
                  Edit Details
                </div>

                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  {!isLoading && (
                    <div
                      style={{
                        ...theme.fontConfig.semiBold,
                        ...globalStyles.mR10,
                      }}
                      onClick={() => {
                        onPaymentAction('reject', 'Reject Payment');
                      }}
                      className="action-button action-button-reject comms-font-size-regular"
                    >
                      {'Reject'}
                    </div>
                  )}
                  <div
                    style={{
                      ...theme.fontConfig.semiBold,
                    }}
                    onClick={() => {
                      savePaymentDetails({ isEdit: true });
                      // onPaymentAction('confirm', 'Confirm Payment');
                    }}
                    className="action-button comms-font-size-regular"
                  >
                    {isLoading ? 'Please wait...' : 'Accept'}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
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
