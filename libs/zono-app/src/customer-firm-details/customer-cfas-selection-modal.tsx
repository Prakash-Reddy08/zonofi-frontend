import {
  Ref,
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { View, FlatList, RefreshControl } from 'react-native';
import {
  getSearchKey,
  getSellerCustomerDetail,
  getWorkspace,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import {
  AddCustomerHeader,
  CfaItemView,
  colors,
  globalStyles,
  Strings,
  Text,
} from '@zonofi/zono-app';
import { BottomSheetModalWrapper, GradientButton } from '../common';
import {
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface CustomerCFAsDivisionSelectionModalProps {
  onBackdropPress: () => void;
  onClose: () => void;
  onPreviewButtonPress?: (item: any) => void;
}

export const CustomerCFAsDivisionSelectionModal = forwardRef(
  (
    props: CustomerCFAsDivisionSelectionModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const { onBackdropPress, onClose, onPreviewButtonPress } = props;

    const [refreshing, setRefreshing] = useState(false);
    const [cfasData, setCfasData] = useState([]);

    const selectedItemsRef = useRef([]);

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['90%'], []);

    const updateRefresh = (val: boolean) => setRefreshing(val);
    const workspaceData = useAppSelector(getWorkspace);
    const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
    const searchedKey = useAppSelector(getSearchKey);
    const workspaceId = workspaceData.id;
    const { cfa = [] } = getSellerCustomer ?? {};
    const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
      useLazyGetAllLocationsQuery();

    useEffect(() => {
      if (
        fetchCFAsLoactionResponse.isSuccess &&
        fetchCFAsLoactionResponse.data?.cfas
      ) {
        const cfasDivisionData = fetchCFAsLoactionResponse.data?.cfas;
        const updatedData = cfasDivisionData.map((item) => ({
          ...item,
          disabledCFA: cfa.some(
            (assignCfa) => item.supplierName === assignCfa.name
          ),
        }));

        setCfasData(updatedData);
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

    const onItemPress = (id: string) => {
      const updatedData = cfasData.map((item: any) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      );
      setCfasData(updatedData);

      const updatedSelectedItems = updatedData.filter((item) => item.selected);
      selectedItemsRef.current = updatedSelectedItems;
    };

    const onPreviewPress = () => {
      onPreviewButtonPress?.(selectedItemsRef.current);
      selectedItemsRef.current = [];
      const updatedData = cfasData.map((item: any) => ({
        ...item,
        selected: false,
      }));
      setCfasData(updatedData);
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
              selectedItemsRef.current = [];
              onClose?.();
            }}
            showSearch
          />
          <View
            style={[
              globalStyles.flex1,
              globalStyles.pH16,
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
                />
              )}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              onEndReachedThreshold={0.5}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={() => updateRefresh(true)}
                />
              }
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={[globalStyles.pB100]}
            />
          </View>
          <View
            style={[
              globalStyles.posAbsolute,
              globalStyles.posBottom10,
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
              disabled={selectedItemsRef.current?.length === 0}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
