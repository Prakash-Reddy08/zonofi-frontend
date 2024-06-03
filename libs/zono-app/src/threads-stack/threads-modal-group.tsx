import React, { Ref, forwardRef } from 'react';
import { FeedsModal } from '../bottom-navigation-stack';
import { ThreadScreenModalRef } from '../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  BooleanInputItemOptions,
  EntityType,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { RNSmartFilter } from '../smart-filter';

interface ThreadsModalGroupProps {}

export const ThreadsModalGroup = forwardRef(
  (props: ThreadsModalGroupProps, ref: Ref<ThreadScreenModalRef>) => {
    const {} = props;

    const feedsModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);

    React.useImperativeHandle(ref, () => ({
      onShowFeedsModal: () => feedsModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.present(),
    }));

    return (
      <>
        <FeedsModal
          ref={feedsModalRef}
          entityTypes={[EntityType.Order, EntityType.Claim]}
        />
        <RNSmartFilter
          ref={filterRef}
          booleanInputItemOptions={[BooleanInputItemOptions.UnreadMessages]}
          listInputItemOptions={[
            ListInputItemOptions.threadTransactionTags,
            ListInputItemOptions.principal,
          ]}
        />
      </>
    );
  }
);
