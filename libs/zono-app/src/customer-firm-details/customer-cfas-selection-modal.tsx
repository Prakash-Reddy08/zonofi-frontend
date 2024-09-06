import {
  Ref,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { View, FlatList, RefreshControl } from 'react-native';
import {
  CfaData,
  dispatch,
  getSearchKey,
  getSelectedCfaDivision,
  getSellerCustomerDetail,
  getWorkspace,
  updateCfaDivisionDetails,
  updateSelectedCfaDivisionDetails,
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
import {
  BottomSheetModalWrapper,
  GradientButton,
} from '../common';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { debounce, isEmpty } from 'lodash';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface CustomerCFAsDivisionSelectionModalProps {
  onBackdropPress: () => void;
  onClose: () => void;
  onPreviewButtonPress?: (item: any) => void;
  screen?: string;
  onDonePress?: () => void;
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
      screen = '',
      onDonePress,
    } = props;

    const [refreshing, setRefreshing] = useState(false);
    const [cfasData, setCfasData] = useState([]);

    const selectedItemsRef = useRef([]);
    const isSearchingRef = useRef(false);

    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const updateRefresh = (val: boolean) => setRefreshing(val);
    const backGrounds = colors.lightTheme.avatarRandomColors;

    const [cfaDivisionData, setCfaDivisionData] = useState<CfaData[]>([]);

    const selectedCfaDivision = useAppSelector(getSelectedCfaDivision) ?? [];
    const workspaceData = useAppSelector(getWorkspace);
    const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
    const searchedKey = useAppSelector(getSearchKey);
    const workspaceId = workspaceData.id;
    const { cfa = [] } = getSellerCustomer ?? {};
    const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
      useLazyGetAllLocationsQuery();

    const fetchCFAsLoactionApi = () => {
      if (!isSearchingRef.current) {
        fetchCFAsLoaction({
          workspaceId,
        });
      }
    };

    useEffect(() => {
      setRefreshing(false);
      fetchCFAsLoactionApi();
    }, []);

    const debounceSearch = useCallback(
      debounce((searchKey) => {
        isSearchingRef.current = true;
        fetchCFAsLoaction({
          workspaceId,
          searchKey,
        });
      }, 100),
      [workspaceId, fetchCFAsLoaction]
    );

    useEffect(() => {
      if (!isEmpty(selectedCfaDivision)) {
        setCfaDivisionData(selectedCfaDivision);
      }
    }, [selectedCfaDivision]);

    useEffect(() => {
      if (searchedKey && searchedKey.length > 2) {
        debounceSearch(searchedKey);
      } else if (searchedKey === '') {
        fetchCFAsLoactionApi();
      }

      return () => {
        debounceSearch.cancel();
      };
    }, [searchedKey, debounceSearch]);

    useEffect(() => {
      if (
        fetchCFAsLoactionResponse.isSuccess &&
        fetchCFAsLoactionResponse.data?.cfas
      ) {
        const cfasDivisionData = fetchCFAsLoactionResponse.data?.cfas;
        if (screen === 'editCustomer') {
          const updatedData = cfasDivisionData.map((item) => ({
            ...item,
            disabledCFA: cfa.some(
              (assignCfa) => item.supplierName === assignCfa.name
            ),
          }));

          setCfasData(updatedData);
        } else {
          setCfasData(cfasDivisionData);
          dispatch(updateCfaDivisionDetails(cfasDivisionData));
        }
      }
    }, [fetchCFAsLoactionResponse, searchedKey]);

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

    const onAssignCfaPress = () => {
      const selectedItemsSet = new Set(
        selectedItemsRef.current.map((item) => item.id)
      );
      const newItemsToAdd = selectedItemsRef.current.filter(
        (item) => !cfaDivisionData.some((cfaItem) => cfaItem.id === item.id)
      );
      const updatedItems = cfaDivisionData.filter((item) =>
        selectedItemsSet.has(item.id)
      );
      const finalUpdatedItems = [...updatedItems, ...newItemsToAdd];

      dispatch(updateSelectedCfaDivisionDetails(finalUpdatedItems));
      onDonePress?.();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        //@ts-ignore
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
        onBackAction={() => {}}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <AddCustomerHeader
            mainTitle={Strings.ADD_CFAS_DIVISION}
            leftButtonPress={() => {
              selectedItemsRef.current = [];
              onClose?.();
            }}
            showSearch
            onSearchClearPress={() => {
              isSearchingRef.current = false;
              fetchCFAsLoactionApi();
            }}
            onSearchTextChange={(text) => {
              if (text === '' && searchedKey === '') {
                fetchCFAsLoactionApi();
              }
            }}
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

            <View
              style={[
                globalStyles.posAbsolute,
                globalStyles.posBottom10,
                globalStyles.posLeft16,
                globalStyles.posRight16,
              ]}
            >
              <GradientButton
                onPress={
                  screen === 'addCustomer' ? onAssignCfaPress : onPreviewPress
                }
                text={
                  screen === 'addCustomer'
                    ? `Assign ${selectedItemsRef.current?.length} CFAs`
                    : Strings.PREVIEW
                }
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                disabled={selectedItemsRef.current?.length === 0}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
