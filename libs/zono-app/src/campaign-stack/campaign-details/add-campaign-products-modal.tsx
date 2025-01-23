import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Ref, forwardRef, useState } from 'react';
import { ModalWrapper } from '../../common';
import { Strings } from '../../constants';
import { getMetricValue } from '../../helpers';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';

interface AddCampaignProductsModalProps {
  closeModal: () => void;
  onAddCampaignProuducts: (ids: string[]) => void;
}
export const AddCampaignProductsModal = forwardRef(
  (props: AddCampaignProductsModalProps, ref: Ref<BottomSheetModal>) => {
    const { closeModal, onAddCampaignProuducts } = props;
    const renderContent = () => {
      return <></>;
    };

    const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

    return (
      <ModalWrapper
        ref={ref}
        title={Strings.ADD_PRODUCTS}
        leftText={Strings.CLOSE}
        onLeftPress={() => {
          setSelectedProductIds([]);
          closeModal();
        }}
        onBackdropPress={closeModal}
        content={renderContent()}
        onActionPress={() => closeModal()}
        rightText={Strings.CLEAR_ALL}
        onRightPress={() => setSelectedProductIds([])}
        loading={false}
        requireSearchBar
        requireBottomButton={selectedProductIds?.length > 0}
        bottomButtonTitle={`Add ${getMetricValue(
          selectedProductIds?.length
        )} products`}
        onCrossIconPress={() => {
          dispatch(updateSearchKey(''));
        }}
        onBottomButtonPress={() => onAddCampaignProuducts(selectedProductIds)}
      />
    );
  }
);
