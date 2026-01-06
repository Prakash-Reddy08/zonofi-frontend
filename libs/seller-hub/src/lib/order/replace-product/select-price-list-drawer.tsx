import { useEffect, useState } from 'react';
import { BottomModal } from '../../components';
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

  const [selectedPricelist, setSelectedPricelist] = useState<{
    pricelistId: string | undefined;
    pricelistName: string | undefined;
  }>({
    pricelistId: selectedPricelistId,
    pricelistName: selectedPricelistName,
  });

  return (
    <BottomModal
      leftText="Close"
      isVisible={isOpen}
      onLeftAction={onClose}
      children={
        <SelectPriceListDrawerContent
          selectedPricelist={selectedPricelist}
          setSelectedPricelist={setSelectedPricelist}
          priceList={priceList}
        />
      }
      title="Select Pricelist"
      showSearch={true}
      modalContainerStyles={{
        height: '55vh',
      }}
      searchPlaceholder={'Search Pricelist'}
      bottomButton={
        selectedPricelist?.pricelistId !== undefined &&
        selectedPricelist?.pricelistName !== undefined
          ? 'Apply'
          : undefined
      }
      onBottomAction={() => {
        onSelectPricelist(
          selectedPricelist?.pricelistId,
          selectedPricelist?.pricelistName
        );
        onClose?.();
      }}
    />
  );
};
