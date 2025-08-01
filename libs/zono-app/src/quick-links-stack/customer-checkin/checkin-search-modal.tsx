import {
  dispatch,
  updateSearchKey,
  VisitResponse,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  FullScreenModalWrapper,
  FullScreenModalWrapperHandle,
} from '../../common';
import { CheckinSearchView } from './checkin-search-view';

interface Props {
  filtertype?: string; // 'customer' | 'sales'
  data: VisitResponse[];
}

export const CheckinSearchModal = React.forwardRef<
  FullScreenModalWrapperHandle,
  Props
>((props, ref) => {
  return (
    <FullScreenModalWrapper ref={ref}>
      <CheckinSearchView
        {...props}
        onClose={() => {
          dispatch(updateSearchKey(''));
          ref?.current?.close();
        }}
      />
    </FullScreenModalWrapper>
  );
});
