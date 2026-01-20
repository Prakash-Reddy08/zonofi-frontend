import React from 'react';
import './customer-contact.scss';
import { Z_SVGS } from '../assets';
import { KebabMenu, ZoAvatar, ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import { useCustomerContact } from './use-customer-contact';
import { CustomerContactDrawer } from '../customer-contact-drawer/customer-contact-drawer';
import {
  CustomerContactDetailsProps,
  dispatch,
  updateActiveCustomerContact,
} from '@zonofi/seller-rtk-store';
import { splitPhoneNumber } from '@zonofi/common';

export const CustomerContact: React.FC = () => {
  const {
    contactsList,
    customerContactDrawer,
    setCustomerContactDrawer,
    deleteContact,
    showDeletePopup,
    setShowDeletePopup,
    dialCode,
  } = useCustomerContact();
  return (
    <div className="customer-contact-container ">
      <div className="customer-contact-container-header">
        <span className="customer-contact-container-header-title primary-font-semibold">
          Contact ({contactsList?.length})
        </span>
        {contactsList?.length > 0 && (
          <ZoButton
            label={'Add Contact'}
            onClick={() => {
              setCustomerContactDrawer({
                isOpen: true,
                status: 'new',
              });
            }}
            startIcon={
              <img src={SHARED_SVGS.AddCircle} width={20} height={20} />
            }
            className="customer-contact-container-header-button primary-font-semibold"
          />
        )}
      </div>
      {contactsList?.length === 0 ? (
        <div className="customer-contact-container-card">
          <img src={Z_SVGS.CustomerContact} width={80} height={80} />
          <span className="customer-contact-container-card-desc primary-font-regular">
            {' '}
            No contacts added yet would you like to add now?
          </span>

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
            className="customer-contact-container-card-button primary-font-semibold"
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
        </div>
      ) : (
        <div className="customer-contact-list">
          {contactsList?.map((each: CustomerContactDetailsProps, index) => (
            <div key={each?.id} className="customer-contact-list-each">
              <div className="customer-contact-list-each-left">
                <ZoAvatar title={each.profileName} />
                <div className="customer-contact-list-each-left-details">
                  <span className="customer-contact-list-each-left-details-name primary-font-regular">
                    {each?.displayName}
                  </span>
                  <span className="customer-contact-list-each-left-details-mobile primary-font-regular">
                    {splitPhoneNumber(each?.mobile ?? '')?.dialCode}{' '}
                    {splitPhoneNumber(each?.mobile ?? '')?.phone}
                  </span>
                </div>
              </div>
              {!each?.isPlatForm && (
                <span className="customer-contact-list-each-right">
                  {' '}
                  <KebabMenu
                    options={[
                      {
                        icon: SHARED_SVGS.EditBlackIcon,
                        text: 'Edit',
                        onClick: async () => {
                          await dispatch(updateActiveCustomerContact(each));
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
                        onClick: (e) => {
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
                </span>
              )}
              {showDeletePopup?.isOpen && showDeletePopup?.index === index && (
                <div className="deletePopupWrapper">
                  <div className="deletePopup">
                    <h4>Remove Contact</h4>
                    <p>Are you sure you want to remove this contact?</p>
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
            </div>
          ))}
        </div>
      )}
      <CustomerContactDrawer
        module="customer"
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
