import { useEffect, useState } from 'react';
import {
  dispatch,
  getAllSelectedItems,
  getDivisionListData,
  getSearchKey,
  getWorkspace,
  updateAllSelectedItem,
  updateShowDivisionIdsData,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';

interface CustomerCFAsDivisionSelectionModalProps {
  onPreviewButtonPress?: (item: any) => void;
}

export const useCustomerCFAsDivisionSelectionModal = (
  props: CustomerCFAsDivisionSelectionModalProps
) => {
  const { onPreviewButtonPress } = props;
  const [cfasData, setCfasData] = useState([]);

  const workspaceData = useAppSelector(getWorkspace);
  const searchedKey = useAppSelector(getSearchKey);
  const workspaceId = workspaceData.id;
  const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
    useLazyGetAllLocationsQuery();

  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const divisionData = useAppSelector(getDivisionListData);

  useEffect(() => {
    if (
      fetchCFAsLoactionResponse.isSuccess &&
      fetchCFAsLoactionResponse.data?.cfas
    ) {
      const cfasDivisionData = fetchCFAsLoactionResponse.data?.cfas;
      setCfasData(cfasDivisionData);
    }
  }, [fetchCFAsLoactionResponse, searchedKey]);

  useEffect(() => {
    if (searchedKey?.length > 2) {
      fetchCFAsLoaction({
        workspaceId,
        searchKey: searchedKey,
      });
    } else {
      fetchCFAsLoaction({
        workspaceId,
      });
    }
  }, [searchedKey]);

  const onItemPress = (item: any) => {
    dispatch(updateAllSelectedItem(item));
  };

  const onPreviewPress = () => {
    const processedData = allSelectedItems.map(
      (item: {
        id: string;
        supplierName: string;
        fulfillmentLocationCode: string;
      }) => ({
        id: item.id,
        supplierName: item.supplierName,
        fulfillmentLocationCode: item.fulfillmentLocationCode,
        divisionData: divisionData.divisions,
      })
    );
    onPreviewButtonPress?.(processedData);
    dispatch(updateShowDivisionIdsData({ items: allSelectedItems }));
    dispatch(updateAllSelectedItem({}));
  };

  return {
    cfasData,
    allSelectedItems,
    divisionData,
    onItemPress,
    onPreviewPress,
  };
};
