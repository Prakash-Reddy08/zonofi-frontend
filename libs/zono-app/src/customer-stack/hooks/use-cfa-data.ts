import { useEffect, useState } from 'react';
import {
  useAppSelector,
  useLazyGetAllLocationsQuery,
  getWorkspaceId,
  getSearchKey,
  dispatch,
  updateAllSelectedItem,
  getDivisionListData,
  getAllSelectedItems,
  updateShowDivisionIdsData,
  Location,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { ZONOAPPROUTES } from '../../constants';

export const useCfaData = () => {
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchedKey = useAppSelector(getSearchKey) ?? '';
  const divisionData = useAppSelector(getDivisionListData);
  const allSelectedItems = useAppSelector(getAllSelectedItems);

  const [fetchCFAsLocation, fetchCFAsLocationResponse] =
    useLazyGetAllLocationsQuery();

  const [cfasData, setCfasData] = useState<Location[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const params = {
      workspaceId,
      isNoCache: true,
      ...(searchedKey?.length > 2 && { searchKey: searchedKey }),
    };

    fetchCFAsLocation(params);
  }, [searchedKey]);

  useEffect(() => {
    if (
      fetchCFAsLocationResponse.isSuccess &&
      fetchCFAsLocationResponse.data?.cfas
    ) {
      setCfasData(fetchCFAsLocationResponse.data.cfas);
      setLoading(false);
    } else if (fetchCFAsLocationResponse.isError) {
      setLoading(false);
    }
  }, [fetchCFAsLocationResponse]);

  const onItemPress = (item: Location) => {
    dispatch(updateAllSelectedItem(item));
  };

  const onAssignCfasPress = () => {
    const selectedCfaDivisionsData = allSelectedItems.map(
      (item: {
        id: string;
        supplierName: string;
        fulfillmentLocationCode: string;
      }) => {
        return {
          id: item.id,
          supplierName: item.supplierName,
          fulfillmentLocationCode: item.fulfillmentLocationCode,
          divisionData: divisionData.divisions.map((division) => ({
            ...division,
            isActive: division.isActive ?? true,
          })),
        };
      }
    );

    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ASSIGN_DIVISION_SCREEN, {
      data: selectedCfaDivisionsData,
    });
    dispatch(updateShowDivisionIdsData({ items: allSelectedItems }));
  };

  return {
    cfasData,
    isLoading:
      loading ||
      fetchCFAsLocationResponse?.isLoading ||
      fetchCFAsLocationResponse?.isFetching,
    onItemPress,
    onAssignCfasPress,
  };
};
