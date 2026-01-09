import { useEffect, useState } from 'react';
import { BottomModal } from '../../../components';
import {
  getWorkspaceId,
  Pricing,
  useAppSelector,
  useGetWorkspacePricelistMutation,
} from '@zonofi/zono-money-store';
import { SelectPriceListDrawerContent } from './select-price-list-drawer-content';

interface SelectPriceListDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPricelist: (pricelistId: string, pricelistName: string) => void;
  selectedPriceList?: { pricelistId: string; pricelistName: string };
}

export const SelectPriceListDrawer: React.FC<SelectPriceListDrawerProps> = ({
  isOpen,
  onClose,
  onSelectPricelist,
  selectedPriceList,
}) => {
  const [priceList, setPriceList] = useState<Pricing[]>([]);

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [getPriceListApi, priceListApiResponse] =
    useGetWorkspacePricelistMutation();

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
        },
      });
    }
  }, [isOpen, sellerWorkspaceId]);

  useEffect(() => {
    if (priceListApiResponse.isSuccess && priceListApiResponse.data) {
      setPriceList(priceListApiResponse.data?.pricing ?? []);
    }
  }, [priceListApiResponse]);

  const [currentPricelist, setCurrentPricelist] = useState<{
    pricelistId: string | undefined;
    pricelistName: string | undefined;
  }>({
    pricelistId: selectedPriceList?.pricelistId,
    pricelistName: selectedPriceList?.pricelistName,
  });

  return (
    <BottomModal
      leftText="Close"
      isVisible={isOpen}
      onLeftAction={onClose}
      title="Select Pricelist"
      showSearch={true}
      searchPlaceholder={'Search Pricelist'}
      bottomButton={'Apply'}
      isDisabled={
        currentPricelist?.pricelistId === undefined ||
        currentPricelist?.pricelistName === undefined
      }
      onBottomAction={() => {
        if (currentPricelist?.pricelistId && currentPricelist?.pricelistName)
          onSelectPricelist(
            currentPricelist?.pricelistId,
            currentPricelist?.pricelistName
          );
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
