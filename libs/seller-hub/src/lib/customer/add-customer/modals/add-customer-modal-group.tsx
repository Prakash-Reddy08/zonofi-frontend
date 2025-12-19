import {
  createRef,
  forwardRef,
  Fragment,
  Ref,
  useImperativeHandle,
  useState,
} from 'react';
import { AddCustomerModalGroupRef } from '../../../types';
import { handleTextShare } from '../../../helper';
import { FormattedLocation } from '@zonofi/zono-money-store';
import { CustomerLocationModal } from './customer-location/customer-location-modal';
import { CustomerSuccessModal } from './customer-success/customer-success-modal';

interface AddCustomerModalGroupProps {
  customerData: Record<string, string>;
  onLocationSelect?: (location: FormattedLocation) => void;
}

export const AddCustomerModalGroup = forwardRef(
  (
    { customerData, onLocationSelect }: AddCustomerModalGroupProps,
    ref: Ref<AddCustomerModalGroupRef>
  ) => {
    const [showLocationModal, setShowLocationModal] = useState<boolean>(false);
    const [showSuccessModal, setCustomerSuccessModal] = useState(false);

    useImperativeHandle(ref, () => ({
      openLocationModal: () => setShowLocationModal(true),
      openSuccessModal: () => setCustomerSuccessModal(true),
    }));

    return (
      <Fragment>
        <CustomerLocationModal
          open={showLocationModal}
          onClose={() => setShowLocationModal(false)}
          onLocationSelect={onLocationSelect}
        />
        <CustomerSuccessModal
          open={showSuccessModal}
          onClose={() => setCustomerSuccessModal(false)}
          data={{
            firmName: customerData?.firmName,
            address: customerData?.address,
          }}
          onSharePress={() => {
            handleTextShare({
              customerName: customerData?.customerName,
              firmName: customerData?.firmName,
              address: customerData?.address,
            });
          }}
        />
      </Fragment>
    );
  }
);
