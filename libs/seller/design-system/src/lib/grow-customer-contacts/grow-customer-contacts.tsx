import React from 'react';
import './grow-customer-contacts.scss';
import { KebabMenu, ZoAvatar, ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

import {
  CustomerContactDetailsProps,
  dispatch,
  setActiveCustomerContact,
} from '@zonofi/seller-rtk-store';
import { useGrowCustomerContacts } from './use-grow-customer-contacts';
import { CustomerContactDrawer } from 'libs/seller/design-system/src/lib/customer-contact-drawer/customer-contact-drawer';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { splitPhoneNumber } from '@zonofi/common';

interface GrowCustomerContactsProps {
  module?: string;
}

export const GrowCustomerContacts: React.FC<GrowCustomerContactsProps> = ({
  module = 'grow',
}) => {
  const {
    contactsList,
    customerContactDrawer,
    setCustomerContactDrawer,
    deleteContact,
    showDeletePopup,
    setShowDeletePopup,
  } = useGrowCustomerContacts();
  return (
    <div className="grow-customer-contact-container">
      {contactsList?.length > 0 && (
        <div
          className={`grow-customer-contact-container-header ${module === 'customerDetails' ? 'customer-details' : ''}`}
        >
          <span className="grow-customer-contact-container-header-title primary-font-semibold">
            Contact ({contactsList?.length})
          </span>
          {contactsList?.length > 0 && (
            <ZoButton
              label={'Add Contact'}
              onClick={() => {
                setCustomerContactDrawer({ isOpen: true, status: 'new' });
              }}
              startIcon={
                <img src={SHARED_SVGS.AddCircle} width={20} height={20} />
              }
              className="grow-customer-contact-container-header-button primary-font-semibold"
            />
          )}
        </div>
      )}
      {contactsList?.length === 0 ? (
        <div className="grow-customer-contact-container-card">
          <img src={Z_SVGS.CustomerContact} width={80} height={80} />
          <span className="grow-customer-contact-container-card-desc primary-font-regular">
            {' '}
            {module === 'customerDetails'
              ? 'No contacts added yet'
              : 'No contacts added yet  would you like to add now?'}
          </span>
          {module === 'grow' && (
            <ZoButton
              onClick={() => {
                setCustomerContactDrawer({
                  isOpen: true,
                  status: 'new',
                });
              }}
              label="Add Contact"
              // style={{
              //   backgroundColor: '#EBF6FD',
              //   borderRadius: 4,
              //   color: '#32A7E8',
              // }}
              className="grow-customer-contact-container-card-button primary-font-semibold"
              startIcon={
                <img
                  src={SHARED_SVGS.AddBlueIcon}
                  onClick={() => {
                    setCustomerContactDrawer({
                      isOpen: true,
                      status: 'new',
                    });
                  }}
                />
              }
            />
          )}
        </div>
      ) : (
        <div
          className="grow-customer-contact-list"
          style={{ marginTop: module === 'customerDetails' ? 8 : 0 }}
        >
          {contactsList?.map((each: CustomerContactDetailsProps, index) => (
            <div
              key={each?.id}
              className="grow-customer-contact-list-each"
              style={{ margin: module === 'customerDetails' ? 8 : 0 }}
            >
              <div className="grow-customer-contact-list-each-left">
                <ZoAvatar title={each.name ?? ''} />
                <div className="grow-customer-contact-list-each-left-details">
                  <span className="grow-customer-contact-list-each-left-details-name primary-font-regular">
                    {each?.name || ''}
                  </span>
                  <span className="grow-customer-contact-list-each-left-details-mobile primary-font-regular">
                    {splitPhoneNumber(each?.mobile ?? '')?.dialCode}{' '}
                    {splitPhoneNumber(each?.mobile ?? '')?.phone}
                  </span>
                </div>
              </div>
              {!each?.isPlatForm && (
                <span className="grow-customer-contact-list-each-right grow-customer-contact-kebab-wrapper">
                  <KebabMenu
                    options={[
                      {
                        icon: SHARED_SVGS.EditBlackIcon,
                        text: 'Edit',
                        onClick: async () => {
                          await dispatch(setActiveCustomerContact(each));
                          setCustomerContactDrawer({
                            isOpen: true,
                            status: 'edit',
                          });
                        },
                        fontColor: 'black',
                      },
                      {
                        icon: SHARED_SVGS.RemoveMinusRedIcon,
                        text: 'Remove',
                        onClick: () => {
                          setShowDeletePopup({
                            isOpen: true,
                            index: index,
                          });
                        },
                        fontColor: '#DD360C',
                      },
                    ]}
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'right',
                    }}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                  />
                  {showDeletePopup?.isOpen &&
                    showDeletePopup?.index === index && (
                      <div className="grow-customer-contact-delete-popup-wrapper">
                        <div className="grow-customer-contact-delete-popup">
                          <h4>Remove Contact</h4>
                          <p>
                            Are you sure you want to remove{' '}
                            <strong>{each?.name || 'this contact'}</strong>?
                          </p>
                          <div className="popupButtons">
                            <button
                              className="cancel"
                              onClick={() =>
                                setShowDeletePopup({
                                  isOpen: false,
                                  index: 0,
                                })
                              }
                              style={{
                                padding: '6px 12px',
                                backgroundColor: '#fff',
                                border: '1px solid #ccc',
                                borderRadius: 4,
                                fontWeight: '600',
                              }}
                            >
                              Cancel
                            </button>
                            <button
                              className="delete"
                              onClick={(e) => {
                                deleteContact(each?.id, each?.new ?? true);
                                setShowDeletePopup({
                                  isOpen: false,
                                  index: 0,
                                });
                              }}
                              style={{
                                padding: '6px 12px',
                                backgroundColor: '#DD360C',
                                color: '#fff',
                                border: 'none',
                                borderRadius: 4,
                                fontWeight: '600',
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      <CustomerContactDrawer
        module={module}
        open={customerContactDrawer}
        onClose={() => {
          setCustomerContactDrawer({
            isOpen: false,
            status: 'new',
          });
        }}
      />
    </div>
  );
};
