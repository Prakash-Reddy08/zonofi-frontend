import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Ref, forwardRef } from 'react';
import { ModalWrapper } from '../../common';
import { Strings } from '../../constants';

interface CampaignProductModalProps {}

export const CampaignProductModal = forwardRef(
  (props: CampaignProductModalProps, ref: Ref<BottomSheetModal>) => {
    return (
      <ModalWrapper
        ref={ref}
        title={Strings.ADD_PRODUCTS}
        leftText={Strings.CLOSE}
        onLeftPress={() => {}}
        onBackdropPress={() => {}}
        content={<></>}
        onActionPress={() => {}}
        requireSearchBar
        onSearchChangeText={(text: string) => {}}
        onCrossIconPress={() => {}}
        rightText={'+Add'}
        onRightPress={() => {}}
        loading={false}
      />
    );
  }
);
