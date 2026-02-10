import {
  forwardRef,
  Fragment,
  Ref,
  useImperativeHandle,
  useState,
} from 'react';
import { AddCustomerModalGroupRef } from '../../../types';
import { FilterRoute } from '@zonofi/zono-money-store';
import { CustomerSuccessModal } from './customer-success/customer-success-modal';
import { FilterModal } from '../../../components';

export const AddCustomerModalGroup = forwardRef(
  (props, ref: Ref<AddCustomerModalGroupRef>) => {
    const [showSuccessModal, setCustomerSuccessModal] =
      useState<boolean>(false);
    const [showFilter, setShowFilter] = useState<boolean>(false);

    useImperativeHandle(ref, () => ({
      openSuccessModal: () => setCustomerSuccessModal(true),
      openFilterModal: () => setShowFilter(true),
    }));

    return (
      <Fragment>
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
