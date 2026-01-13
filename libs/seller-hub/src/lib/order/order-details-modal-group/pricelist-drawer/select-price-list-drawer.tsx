import { useEffect, useState } from 'react';
import { BottomModal } from '../../../components';
import {
  dispatch,
  getOrderPricelist,
  getSearchKey,
  getWorkspaceId,
  OrderPricelist,
  Pricing,
  removeSearchKey,
  useAppSelector,
  useGetWorkspacePricelistMutation,
} from '@zonofi/zono-money-store';
import { SelectPriceListDrawerContent } from './select-price-list-drawer-content';
import { isEmpty, isUndefined } from 'lodash';

interface SelectPriceListDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPricelist: (pricelistId: string, pricelistName: string) => void;
}

export const SelectPriceListDrawer: React.FC<SelectPriceListDrawerProps> = ({
  isOpen,
  onClose,
  onSelectPricelist,
}) => {
  const [priceList, setPriceList] = useState<Pricing[]>([]);
  const [currentPricelist, setCurrentPricelist] = useState<OrderPricelist>({
    pricelistId: '',
    pricelistName: '',
  });

  const searchKey = useAppSelector(getSearchKey);
  const selectedPricelist = useAppSelector(getOrderPricelist);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [getPriceListApi, priceListApiResponse] =
    useGetWorkspacePricelistMutation();

  useEffect(() => {
    if (selectedPricelist?.pricelistId) {
      setCurrentPricelist({
        pricelistId: selectedPricelist.pricelistId,
        pricelistName: selectedPricelist.pricelistName,
      });
    }
  }, [selectedPricelist]);

  useEffect(() => {
    if (isOpen) {
      getPriceListApi({
        priceListRequest: {
          sellerWorkspaceId,
          pageNo: 1,
          pageSize: 20,
          workspaceId: sellerWorkspaceId,
          status: 'Active',
          criteria: [],
          ...(searchKey && searchKey.length > 2 ? { searchKey } : {}),
        },
      });
    }
  }, [isOpen, searchKey]);

  useEffect(() => {
    if (priceListApiResponse.isSuccess && priceListApiResponse.data) {
      setPriceList(priceListApiResponse.data?.pricing ?? []);
    }
  }, [priceListApiResponse]);

  return (
    <BottomModal
      leftText="Close"
      isVisible={isOpen}
      onLeftAction={onClose}
      title="Select Pricelist"
      showSearch={true}
      searchPlaceholder={'Search Pricelist'}
      bottomButton={'Apply'}
      isDisabled={isEmpty(priceList) || isUndefined(currentPricelist)}
      onBottomAction={() => {
        if (currentPricelist?.pricelistId && currentPricelist?.pricelistName)
          onSelectPricelist(
            currentPricelist?.pricelistId,
            currentPricelist?.pricelistName
          );
        dispatch(removeSearchKey());
        onClose?.();
      }}
    >
      <SelectPriceListDrawerContent
        selectedPricelist={currentPricelist}
        setSelectedPricelist={setCurrentPricelist}
        priceList={priceList}
      />
    </BottomModal>
  );
};
