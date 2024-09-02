import {
  Ref,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { View, TouchableOpacity, FlatList, RefreshControl } from 'react-native';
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
import { colors, globalStyles, Strings, SVGS, Text } from '@zonofi/zono-app';
import {
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  GradientButton,
} from '../common';
import { hash } from '@zonofi/common';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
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

    const renderItem = ({ item, index }) => {
      const bgColor = backGrounds[hash(item?.supplierName, backGrounds.length)];
      return (
        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            index === 0 && globalStyles.borderRdTop12,
            index === cfasData?.length - 1 && globalStyles.borderRdBottom12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
          onPress={() => onItemPress(item?.id)}
          disabled={item.disabledCFA}
        >
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.pV10,
              globalStyles.pL14,
              globalStyles.pR18,
            ]}
          >
            <View style={[globalStyles.flexRow]}>
              <View
                style={[
                  globalStyles.p10,
                  globalStyles.borderRd100,
                  {
                    backgroundColor: bgColor,
                  },
                ]}
              >
                <SVGS.CFASLocation />
              </View>

              <View style={[globalStyles.mL12]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    {
                      color: colors['lightTheme'].secondaryBlack,
                    },
                  ]}
                >
                  {item?.supplierName}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textPrimaryGrey,
                    },
                  ]}
                >
                  {`${item?.numberOfDivisions} ${Strings.DIVISIONS}`}
                </Text>
              </View>
            </View>
            <Icon
              type={'material-community'}
              name={
                item?.disabledCFA
                  ? 'checkbox-marked-circle'
                  : item?.selected
                  ? 'checkbox-marked-circle'
                  : 'checkbox-blank-circle-outline'
              }
              size={20}
              color={
                item?.disabledCFA
                  ? colors['lightTheme'].textSecondaryGRey
                  : item?.selected
                  ? colors['lightTheme'].brandiesBlue
                  : colors['lightTheme'].textSecondaryGRey
              }
            />
          </View>
          <Divider
            style={[
              globalStyles.divider,
              globalStyles.alignSelfFlexEnd,
              { width: '84%' },
            ]}
          />
        </TouchableOpacity>
      );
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

    const onRightPress = () => {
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
          <View style={[globalStyles.pH20]}>
            <View
              style={[
                globalStyles.flexRowAlStartJcSpaceBetn,
                globalStyles.mT10,
              ]}
            >
              <TouchableOpacity
                onPress={() => {
                  selectedItemsRef.current = [];
                  onClose?.();
                }}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableOpacity>
              <View style={[globalStyles.centerItem]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold18,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {Strings.ADD_CFAS_DIVISION}
                </Text>
              </View>

              {screen === 'addCustomer' && (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={onRightPress}
                  disabled={selectedItemsRef.current?.length === 0}
                  style={{
                    opacity: selectedItemsRef.current?.length === 0 ? 0.6 : 1,
                  }}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.DONE}
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <AnimatedSearchBar
              placeholder={Strings.SEARCH_WITH_CFA}
              hideCancel
              showSearchIcon
              onCrossIconPress={() => {
                isSearchingRef.current = false;
                fetchCFAsLoactionApi();
              }}
              onChangeText={(text) => {
                if (text === '' && searchedKey === '') {
                  fetchCFAsLoactionApi();
                }
              }}
            />
          </View>
          <Divider style={[globalStyles.dividerGray]} />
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
              renderItem={renderItem}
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
            {screen === 'editCustomer' && (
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
            )}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
