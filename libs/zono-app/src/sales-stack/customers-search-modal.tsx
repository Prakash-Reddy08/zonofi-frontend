import { Ref, forwardRef } from 'react';
import {
  FullScreenModalWrapper,
  FullScreenModalWrapperHandle,
} from '../common';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import { CustomersSearchView } from './customers-search-view';

interface CustomerSearchModalProps {
  navigationScreen?: string;
}

export const CustomerSearchModal = forwardRef(
  (props: CustomerSearchModalProps, ref: Ref<FullScreenModalWrapperHandle>) => {
    return (
      <FullScreenModalWrapper ref={ref}>
        <CustomersSearchView
          {...props}
          onClose={() => {
            dispatch(updateSearchKey(''));
            ref?.current?.close();
          }}
        />
      </FullScreenModalWrapper>
    );
  },
);
