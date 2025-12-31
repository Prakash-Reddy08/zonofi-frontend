import { Drawer } from '@mui/material';
import { Check, ChevronLeft } from 'lucide-react';
import React from 'react';
import './customer-contact-drawer.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { useCustomerContactDrawer } from './use-customer-contact-drawer';
import { ZoButton, ZoInputText, ZoSwitch } from '@zonofi/zo-components';
interface CustomerContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CustomerContactDrawer: React.FC<CustomerContactDrawerProps> = ({
  open,
  onClose,
}) => {
  const { inputFiledsList, communicationTag } = useCustomerContactDrawer();
  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '35%', overflowX: 'hidden', zIndex: 99999999 },
      }}
    >
      <div className="customer-contact-drawer">
        <div className="customer-contact-drawer-header">
          <div className="customer-contact-drawer-header-left">
            <ChevronLeft size={24} />
            <div className="customer-contact-drawer-header-left-container">
              <span className="customer-contact-drawer-header-left-container-title primary-font-semibold">
                Add as Customer Contact
              </span>
              <span className="customer-contact-drawer-header-left-container-nav primary-font-regular">
                Contacts /Add new Customer /Customer list
              </span>
            </div>
          </div>
          <img
            src={SHARED_SVGS.CloseIconSmall}
            className="customer-contact-drawer-header-right"
            width={20}
            height={20}
          />
        </div>
        <div className="customer-contact-drawer-body">
          <div className="customer-contact-drawer-body-details">
            <div className="customer-contact-drawer-body-details-init">
              <span className="customer-contact-drawer-body-details-init-title primary-font-semibold">
                Basic details
              </span>
              <span className="customer-contact-drawer-body-details-init-para primary-font-regular">
                Fill in the key details to create the contact.
              </span>
            </div>
            <div className="customer-contact-drawer-body-details-list">
              {inputFiledsList?.map((each) => (
                <div className="customer-contact-drawer-body-details-list-each">
                  <ZoInputText
                    name={each?.label}
                    value={each?.value}
                    title={each?.label}
                    inputFieldProps={{
                      name: 'Name',
                      value: each.value,
                      onChange: (e) => {},
                      style: {
                        width: '48%',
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
                    onBlur={() => {}}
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
              {communicationTag?.map((each) => (
                <div
                  key={each?.text}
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
                    onClick={() => {}}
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
                // if (isTourActive) {
                //   if (currentTourStepIndex === 4) {
                //     dispatch(updateActiveTourTooltipIndex(6));
                //   }
                //   if ([8, 9].includes(currentTourStepIndex)) {
                //     onCancel();
                //     dispatch(
                //       updateActiveTourTooltipIndex(currentTourStepIndex + 2)
                //     );
                //     dispatch(updateShowChecklistCompletionModal(1));
                //   }
                //   const checklistItemId = tourDataFromFirebase?.find(
                //     (tour) => tour.order === activeChecklistItemIndex
                //   )?.id;
                //   checklistItemId && updateTourProgress(checklistItemId);
                // } else {
                //   onCancel();
                // }
              }}
            />
          </div>
          <div style={{ width: '48%' }}>
            <ZoButton
              className="customer-details-add-customer-button font-semiBold"
              style={{ width: '100%' }}
              label={
                'Add Contact'
                // isLoading
                //   ? 'Adding...'
                //   : isEdit
                //     ? 'Update Customer'
                //     : 'Add Customer'
              }
              variant="primary"
              size="medium"
              shape="squared"
              startIcon={<Check size={20} />}
              isLoading={false}
              onClick={() => {
                // submitForm();
              }}
            />
          </div>
        </div>
      </div>
    </Drawer>
  );
};
