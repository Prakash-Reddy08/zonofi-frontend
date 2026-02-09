import { Drawer } from '@mui/material';
import { Check, ChevronLeft } from 'lucide-react';
import React from 'react';
import './customer-contact-drawer.scss';
import { SHARED_SVGS, Tooltip } from '@zonofi/shared';
import { useCustomerContactDrawer } from './use-customer-contact-drawer';
import {
  AvatarSizeVariants,
  ZoAvatar,
  ZoButton,
  ZoInputText,
  ZoSelect,
  ZoSwitch,
} from '@zonofi/zo-components';
interface CustomerContactDrawerProps {
  open: {
    isOpen: boolean;
    status: string;
  };
  module: string;
  onClose: () => void;
}

export const CustomerContactDrawer: React.FC<CustomerContactDrawerProps> = ({
  open,
  module,
  onClose,
}) => {
  const {
    inputFields,
    communicationTags,
    handleChange,
    toggleCommunicationTag,
    addContactFn,
    customerSelection,
    setCustomerSelection,
    options,
    searchText,
    setSearchText,
    activecustomerContactDetails,
    isSubmitting,
  } = useCustomerContactDrawer({ onClose, open, module });
  // Stack above SearchSelectCustomersDrawer (DrawerWrapperNew uses zIndex: 999999)
  const drawerZIndex = 1000000;

  return (
    <Drawer
      open={open?.isOpen}
      onClose={onClose}
      anchor="right"
      ModalProps={{
        slotProps: {
          root: { style: { zIndex: drawerZIndex } },
          backdrop: { style: { zIndex: drawerZIndex } },
        },
      }}
      PaperProps={{
        sx: {
          width: module === 'comms' ? '28%' : '35%',
          overflowX: 'hidden',
          zIndex: drawerZIndex,
        },
      }}
    >
      <div className="customer-contact-drawer">
        <div className="customer-contact-drawer-header">
          <div className="customer-contact-drawer-header-left">
            {module === 'customer' && (
              <ChevronLeft size={24} onClick={() => onClose()} />
            )}
            <div className="customer-contact-drawer-header-left-container">
              <span className="customer-contact-drawer-header-left-container-title primary-font-semibold">
                Add as Customer Contact
              </span>
              {module === 'customer' && (
                <span className="customer-contact-drawer-header-left-container-nav primary-font-regular">
                  Contacts /Add new Customer /Customer list
                </span>
              )}
            </div>
          </div>
          <Tooltip title="Close" arrow>
            <div className="create-campaign-drawer-header-coin-close-btn">
              <img
                src={SHARED_SVGS.CloseIconSmall}
                className="customer-contact-drawer-header-right"
                width={20}
                height={20}
                onClick={() => {
                  onClose();
                }}
              />
            </div>
          </Tooltip>
        </div>
        <div className="customer-contact-drawer-body">
          {module === 'CustomerasContact' && (
            <div className="customer-contact-drawer-body-details">
              <div className="customer-contact-drawer-body-details-init"></div>
              <span className="customer-contact-drawer-body-details-init-title primary-font-semibold">
                Adding to
              </span>
              <span
                className="customer-contact-drawer-body-details-init-listSec primary-font-regular"
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <ZoAvatar
                  title={activecustomerContactDetails?.companyName ?? ''}
                  variant={AvatarSizeVariants.LARGE}
                  shape="round"
                />
                <span
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0px',
                  }}
                >
                  <span style={{ color: '#000' }}>
                    {activecustomerContactDetails?.companyName}
                  </span>
                  <span style={{ fontSize: '12px', color: '#8C8C8C' }}>
                    {activecustomerContactDetails?.customerName} •{' '}
                    {activecustomerContactDetails?.mobileNo}
                  </span>
                </span>
              </span>
            </div>
          )}
          <div className="customer-contact-drawer-body-details">
            <div className="customer-contact-drawer-body-details-init">
              <span className="customer-contact-drawer-body-details-init-title primary-font-semibold">
                Basic details
              </span>
              <span className="customer-contact-drawer-body-details-init-para primary-font-regular">
                Fill in the key details to create the contact.
              </span>
            </div>
            {module === 'comms' && (
              <div style={{ width: '100%' }}>
                <ZoSelect
                  title="To which customer would you like to tag this contact?"
                  value={customerSelection.name}
                  placeholder="Select Customer"
                  menuZIndex={drawerZIndex + 1}
                  onSelectValue={(val: string) => {
                    const findOption = options?.find(
                      (each) => each?.title === val
                    );
                    setCustomerSelection({
                      id: findOption?.id ?? '',
                      name: findOption?.title ?? '',
                    });
                  }}
                  customMenuStyles={{
                    maxHeight: '324px',
                  }}
                  options={options.map((category) => ({
                    label: category.title,
                    value: category.title,
                    subValue: category.mobile,
                  }))}
                  isSearch={true}
                  callBackSearch={(e) => {
                    setSearchText(e);
                  }}
                  searchText={searchText}
                />
              </div>
            )}
            <div className="customer-contact-drawer-body-details-list">
              {inputFields?.map((each, index) => (
                <div
                  className={`customer-contact-drawer-body-details-list-each ${module === 'comms' ? 'full-width' : ''}`}
                  key={index}
                >
                  <ZoInputText
                    name={each?.label}
                    inputVariant={each?.inputVariant}
                    inputType={each?.inputType}
                    value={each?.value}
                    title={each?.label}
                    error={each?.error}
                    helperText={
                      each?.error
                        ? each?.message
                        : each?.helperText
                          ? each?.helperText
                          : ''
                    }
                    helperTextProps={{
                      style: {
                        color: each?.error ? 'red' : '',
                      },
                    }}
                    showIcon={true}
                    inputFieldProps={{
                      name: each?.label,
                      ...(each?.inputVariant !== 'phone'
                        ? {
                            value: each.value,
                            onChange: (e) => {
                              handleChange(index, e?.target?.value);
                            },
                          }
                        : {}),
                      style: {
                        width: '100%',
                      },
                    }}
                    placeholder="Enter"
                    required={each?.required}
                    customZoInputContainerTitle={{
                      paddingBottom: 2,
                      marginBottom: 2,
                      fontWeight: 500,
                      lineHeight: '20px',
                      fontFamily: 'Segoe-UI-VF',
                    }}
                    disabled={
                      each?.label === 'Mobile Number' &&
                      module === 'CustomerasContact'
                    }
                    onBlur={(value) => {
                      handleChange(index, value);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="customer-contact-drawer-body-communication">
            <div className="customer-contact-drawer-body-communication-init">
              <span className="customer-contact-drawer-body-communication-init-title primary-font-semibold">
                Communication Preferences
              </span>
              <span className="customer-contact-drawer-body-communication-init-para primary-font-regular">
                Assign a role for this contact for outgoing messages
              </span>
            </div>
            <div className="customer-contact-drawer-body-communication-list">
              {communicationTags?.map((each, index) => (
                <div
                  key={index}
                  className="customer-contact-drawer-body-communication-list-each"
                >
                  <img
                    src={each?.icon}
                    width={20}
                    height={20}
                    className="customer-contact-drawer-body-communication-list-each-img"
                  />
                  <div className="customer-contact-drawer-body-communication-list-each-left">
                    <span className="customer-contact-drawer-body-communication-list-each-left-title primary-font-regular">
                      {each?.text}
                    </span>
                    <span className="customer-contact-drawer-body-communication-list-each-left-para primary-font-regular">
                      {each?.para}
                    </span>
                  </div>
                  <ZoSwitch
                    checked={each?.status}
                    onClick={() => {
                      toggleCommunicationTag(index);
                    }}
                    color="#2ABB7F"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          className="form-actions"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '1rem',
            paddingLeft: '24px',
            paddingRight: '24px',
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            justifyContent: 'space-around',
            zIndex: 99,
            margin: 0,
            width: '100%',
            boxSizing: 'border-box',
            backgroundColor: '#132c45',
          }}
        >
          <div style={{ width: '48%' }}>
            <ZoButton
              className="font-semiBold"
              style={{ width: '100%' }}
              label="Cancel"
              variant="secondaryDanger"
              size="medium"
              shape="squared"
              startIcon={<SHARED_SVGS.CloseRedIcon width={16} height={16} />}
              onClick={() => {
                onClose();
              }}
            />
          </div>
          <div style={{ width: '48%' }}>
            <ZoButton
              className="customer-details-add-customer-button font-semiBold"
              style={{ width: '100%' }}
              label={'Add Contact'}
              variant="primary"
              size="medium"
              shape="squared"
              startIcon={<Check size={20} />}
              isLoading={isSubmitting}
              disabled={isSubmitting}
              onClick={() => {
                addContactFn();
              }}
            />
          </div>
        </div>
      </div>
    </Drawer>
  );
};
