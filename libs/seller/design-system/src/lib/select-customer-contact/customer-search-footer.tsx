import React from 'react';
import { globalStyles } from '@zonofi/shared';
import { DualButton, GetString, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';
import {
  getActiveCustomerContactDetails,
  updateEditCustomersContact,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface CustomerSearchFooterProps {
  selectedCustomer: any;
  setSelectedCustomer: (value: any) => void;
  onClose: () => void;
  setCustomerContactDrawer: (value: {
    isOpen: boolean;
    status: string;
  }) => void;
}

export const CustomerSearchFooter: React.FC<CustomerSearchFooterProps> = ({
  setSelectedCustomer,
  selectedCustomer,
  onClose,
  setCustomerContactDrawer,
}) => {
  const activecustomerContactDetails = useAppSelector(
    getActiveCustomerContactDetails
  );

  console.log(
    activecustomerContactDetails,
    'return theactiveCustomerContact',
    selectedCustomer
  );
  return (
    <div className="search-select-customer-drawer-footer">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <GetString
          text={`${selectedCustomer?.name} Customers Selected`}
          fontColor="#fff"
          fontSize="12px"
        />
        <div
          onClick={() => {
            setSelectedCustomer({
              id: '',
              name: '',
              companyName: '',
              mobile: '',
            });
          }}
          style={{ ...globalStyles.mL16, cursor: 'ponter' }}
        >
          <GetString
            text={'Clear Selection'}
            fontColor="#DD360C"
            fontSize="14px"
            fontStyle="regular"
            style={{
              cursor: 'pointer',
            }}
          />
        </div>
      </div>
      <DualButton
        primary={{
          text: 'Add as customer',
          onClick: () => {
            const updateObjCustomer = {
              ...activecustomerContactDetails,
              customerId: selectedCustomer?.id,
              customerName: selectedCustomer?.name,
              companyName: selectedCustomer.companyName,
              mobileNo: selectedCustomer?.mobile,
            };
            console.log(updateObjCustomer, 'updatedObject');
            updateEditCustomersContact(updateObjCustomer);
            setCustomerContactDrawer({
              isOpen: true,
              status: 'edit',
            });
          },
          backgroundColor: '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          loadingText: 'Pulishing to Customers...',
          showArrow: true,
        }}
      />
    </div>
  );
};
