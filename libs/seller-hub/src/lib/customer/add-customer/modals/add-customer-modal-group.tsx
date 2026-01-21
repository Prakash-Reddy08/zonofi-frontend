import {
  forwardRef,
  Fragment,
  Ref,
  useImperativeHandle,
  useState,
} from 'react';
import { AddCustomerModalGroupRef } from '../../../types';
import { FilterRoute, FormattedLocation } from '@zonofi/zono-money-store';
import { CustomerLocationModal } from './customer-location/customer-location-modal';
import { CustomerSuccessModal } from './customer-success/customer-success-modal';
import { FilterModal } from '../../../components';

interface AddCustomerModalGroupProps {
  onLocationSelect?: (location: FormattedLocation) => void;
}

export const AddCustomerModalGroup = forwardRef(
  (
    { onLocationSelect }: AddCustomerModalGroupProps,
    ref: Ref<AddCustomerModalGroupRef>
  ) => {
    const [showLocationModal, setShowLocationModal] = useState<boolean>(false);
    const [showSuccessModal, setCustomerSuccessModal] =
      useState<boolean>(false);
    const [showFilter, setShowFilter] = useState<boolean>(false);

    useImperativeHandle(ref, () => ({
      openLocationModal: () => setShowLocationModal(true),
      openSuccessModal: () => setCustomerSuccessModal(true),
      openFilterModal: () => setShowFilter(true),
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
        />
        <FilterModal
          route={FilterRoute.Customer}
          onClose={() => setShowFilter(false)}
          open={showFilter}
        />
      </Fragment>
    );
  }
);
