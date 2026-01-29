import { useEffect, useRef, useState } from 'react';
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
import { debounce } from 'lodash';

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
  const debouncedFetchRef = useRef<any>(null);

  const [isloading, setIsloading] = useState(false);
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
    debouncedFetchRef.current = debounce((search?: string) => {
      getPriceListApi({
        priceListRequest: {
          sellerWorkspaceId,
          pageNo: 1,
          pageSize: 50,
          workspaceId: sellerWorkspaceId,
          status: 'Active',
          criteria: [],
          ...(search && search.length > 2 ? { searchKey: search } : {}),
        },
      });
    }, 500);
  }, [sellerWorkspaceId]);

  useEffect(() => {
    if (!isOpen) return;
    setIsloading(true);
    debouncedFetchRef.current(searchKey);
  }, [searchKey, isOpen]);

  useEffect(() => {
    if (priceListApiResponse.isSuccess && priceListApiResponse.data) {
      setPriceList(priceListApiResponse.data?.pricing ?? []);
      setIsloading(false);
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
      leftTextStyle={'close-text'}
    >
      <SelectPriceListDrawerContent
        selectedPricelist={currentPricelist}
        setSelectedPricelist={setCurrentPricelist}
        priceList={priceList}
        isloading={isloading}
      />
    </BottomModal>
  );
};
