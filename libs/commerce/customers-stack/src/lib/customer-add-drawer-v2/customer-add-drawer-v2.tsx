import React from 'react';
import { TailSpin } from 'react-loader-spinner';
import { Drawer } from '@mui/material';
import { CustomerForm } from './components/CustomerForm/CustomerForm';
import _ from 'lodash';
import { WarningModal } from '@zonofi/shared';
import {
  CustomerAddDrawerV2Props,
  useCustomerAddDrawerV2,
} from './useCustomerAddDrawerV2';

export const CustomerAddDrawerV2: React.FC<CustomerAddDrawerV2Props> = ({
  isOpenDrawer,
  setIsOpenDrawer,
  getCustomers,
  customerDetailsResponse,
  getCustomerDetailsIsLoading,
  setIsOpenDeatilsDrawer,
  editOpenedFromList,
  setFormEdited,
  customerDetailsError,
  setIsCustomerDetailsDrawerOpen,
  openCustomFieldsDrawer,
}) => {
  const {
    formData,
    setFormData,
    handleCreateCustomer,
    isLoading,
    onCancel,
    isSwitchOn,
    setIsSwitchOn,
    customFields,
    updateCustomFieldValue,
    errorModal,
    setErrorModal,
    onCloseAddCustomerDrawer,
    selectedCountryMobile1,
    selectedCountryMobile2,
  } = useCustomerAddDrawerV2({
    isOpenDrawer,
    setIsOpenDrawer,
    getCustomers,
    customerDetailsResponse,
    getCustomerDetailsIsLoading,
    setIsOpenDeatilsDrawer,
    editOpenedFromList,
    setFormEdited,
    setIsCustomerDetailsDrawerOpen,
    openCustomFieldsDrawer,
  });

  console.log('test: customerDetailsResponse: ', customerDetailsResponse);

  return (
    <Drawer
      open={isOpenDrawer?.open}
      onClose={() => onCloseAddCustomerDrawer(false)}
      transitionDuration={0}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
          zIndex: 999999,
          backgroundColor: 'none',
        },
      }}
    >
      {getCustomerDetailsIsLoading ? (
        <div className="customer-add-drawer-spinner">
          <TailSpin height={26} width={26} color={'#0000FF'} />
        </div>
      ) : customerDetailsError ? (
        <div className="customer-details-error-message">
          Something went wrong. Please try again later.
        </div>
      ) : (
        <>
          <CustomerForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleCreateCustomer}
            onCancel={onCancel}
            isLoading={isLoading}
            isEdit={isOpenDrawer.type === 'edit'}
            isSwitchOn={isSwitchOn}
            setIsSwitchOn={setIsSwitchOn}
            customFields={customFields}
            updateCustomFieldValue={updateCustomFieldValue}
            openCustomFieldsDrawer={openCustomFieldsDrawer}
            selectedCountryMobile1={selectedCountryMobile1}
            selectedCountryMobile2={selectedCountryMobile2}
          />
          <WarningModal
            open={errorModal.show}
            onClose={() =>
              setErrorModal({
                show: false,
                message: '',
              })
            }
            heading={
              customerDetailsResponse
                ? 'Customer Update Failed!'
                : 'Customer Creation Failed!'
            }
            content={errorModal.message}
            cancelButton={{
              text: 'Discard',
              onPress: () => {
                setErrorModal({
                  show: false,
                  message: '',
                });
                onCloseAddCustomerDrawer(false);
              },
            }}
            primaryButton={{
              text: 'Continue Editing',
              onPress: () =>
                setErrorModal({
                  show: false,
                  message: '',
                }),
            }}
          />
        </>
      )}
    </Drawer>
  );
};
