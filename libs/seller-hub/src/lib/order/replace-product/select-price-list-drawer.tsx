import { BottomModal } from '@zonofi/seller-hub/components';
import {
  getWorkspaceId,
  PriceListResponse,
  Pricing,
  useAppSelector,
  useGetWorkspacePricelistMutation,
} from '@zonofi/zono-money-store';
import { useEffect, useState } from 'react';
import { SelectPriceListDrawerContent } from './select-price-list-drawer-content';

interface SelectPriceListDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPricelist: (
    pricelistId: string | undefined,
    pricelistName: string | undefined
  ) => void;
  selectedPricelistId: string | undefined;
  selectedPricelistName: string | undefined;
}

export const SelectPriceListDrawer: React.FC<SelectPriceListDrawerProps> = ({
  isOpen,
  onClose,
  onSelectPricelist,
  selectedPricelistId,
  selectedPricelistName,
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

  return (
    <BottomModal
      leftText="Close"
      isVisible={isOpen}
      onLeftAction={onClose}
      children={
        <SelectPriceListDrawerContent
          onSelectPriceList={onSelectPricelist}
          selectedPricelistId={selectedPricelistId}
          selectedPricelistName={selectedPricelistName}
          priceList={priceList}
          onClose={onClose}
        />
      }
      title="Select Pricelist"
      showSearch={true}
      modalContainerStyles={{
        height: '55vh',
      }}
    />
  );
};
