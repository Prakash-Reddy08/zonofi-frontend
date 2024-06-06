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

interface ThreadsModalGroupProps {
  isSales: boolean;
}

export const ThreadsModalGroup = forwardRef(
  (props: ThreadsModalGroupProps, ref: Ref<ThreadScreenModalRef>) => {
    const { isSales } = props;

    const feedsModalRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);

    React.useImperativeHandle(ref, () => ({
      onShowFeedsModal: () => feedsModalRef?.current?.present(),
      onShowFilterModal: () => filterRef?.current?.present(),
    }));

    const listInputItemOptions = isSales
      ? [
          ListInputItemOptions.threadTransactionTags,
          ListInputItemOptions.customers,
        ]
      : [
          ListInputItemOptions.threadTransactionTags,
          ListInputItemOptions.principal,
        ];

    return (
      <>
        <FeedsModal
          ref={feedsModalRef}
          entityTypes={[EntityType.Order, EntityType.Claim]}
        />
        <RNSmartFilter
          ref={filterRef}
          booleanInputItemOptions={[BooleanInputItemOptions.UnreadMessages]}
          listInputItemOptions={listInputItemOptions}
        />
      </>
    );
  }
);
