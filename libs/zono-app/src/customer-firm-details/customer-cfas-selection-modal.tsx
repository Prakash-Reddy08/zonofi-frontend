import { Ref, forwardRef, useEffect, useMemo, useState } from 'react';
import { View, FlatList } from 'react-native';
import {
  dispatch,
  getAllSelectedItems,
  getDivisionListData,
  getSearchKey,
  getWorkspace,
  Location,
  updateAllSelectedItem,
  updateShowDivisionIdsData,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModalWrapper, GradientButton, Text } from '../common';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../styles';
import { AddCustomerHeader } from '../sales-stack';
import { Strings } from '../constants';
import { CfaItemView } from './cfa-item-view';
import { isIos } from '@zonofi/common';

interface CustomerCFAsDivisionSelectionModalProps {
  onBackdropPress: () => void;
  onClose: () => void;
  checkDefaultCfa?: boolean;
  onPreviewButtonPress?: (item: any) => void;
}

export const CustomerCFAsDivisionSelectionModal = forwardRef(
  (
    props: CustomerCFAsDivisionSelectionModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const {
      onBackdropPress,
      onClose,
      onPreviewButtonPress,
      checkDefaultCfa = true,
    } = props;

    const [cfasData, setCfasData] = useState<Location[]>([]);

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['90%'], []);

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
      if (searchedKey && searchedKey?.length > 2) {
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

    const onItemPress = (item: Location) => {
      dispatch(updateAllSelectedItem(item));
    };

    const onPreviewPress = () => {
      const processedData = allSelectedItems.map(
        (item: {
          id: string;
          supplierName: string;
          fulfillmentLocationCode: string;
        }) => {
          return {
            id: item.id,
            supplierName: item.supplierName,
            fulfillmentLocationCode: item.fulfillmentLocationCode,
            divisionData: divisionData.divisions,
          };
        }
      );
      onPreviewButtonPress?.(processedData);
      dispatch(updateShowDivisionIdsData({ items: allSelectedItems }));
      dispatch(updateAllSelectedItem({}));
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
        onBackAction={() => {}}
      >
        <BottomSheetView style={[globalStyles.flex1]}>
          <AddCustomerHeader
            mainTitle={Strings.ADD_CFAS_DIVISION}
            leftButtonPress={() => {
              dispatch(updateAllSelectedItem({}));
              onClose?.();
            }}
            showSearch
          />
          <View
            style={[
              globalStyles.flex1,
              globalStyles.pH12,
              { backgroundColor: colors['lightTheme'].cloudedPearl },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOne,
                globalStyles.mB12,
                globalStyles.mT24,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >{`${cfasData?.length} ${Strings.CFAS}`}</Text>

            <FlatList
              extraData={cfasData}
              data={cfasData}
              renderItem={({ item, index }) => (
                <CfaItemView
                  item={item}
                  index={index}
                  onItemPress={onItemPress}
                  isLast={index === cfasData?.length - 1}
                  numberOfDivisions={divisionData?.totalRecords}
                  checDefaultCfa={checkDefaultCfa}
                />
              )}
              keyExtractor={(item) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={[globalStyles.pB100]}
            />
          </View>
          <View
            style={[
              globalStyles.posAbsolute,
              isIos() ? globalStyles.posBottom20 : globalStyles.posBottom12,
              globalStyles.posLeft16,
              globalStyles.posRight16,
            ]}
          >
            <GradientButton
              onPress={onPreviewPress}
              text={Strings.PREVIEW}
              gradientColor={Object.values(
                colors['lightTheme'].secondaryGradient
              )}
              disabled={allSelectedItems?.length === 0}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
