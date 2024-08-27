import {
  Ref,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import {
  getSearchKey,
  getSellerCustomerDetail,
  getWorkspace,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
  usePagination,
} from '@zonofi/zono-app';
import {
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  GradientButton,
} from '../common';
import { hash } from '@zonofi/common';
import { debounce, isEmpty } from 'lodash';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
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
    const [lastPageNo, setLastPageNo] = useState(null);
    const [cfasData, setCfasData] = useState([]);

    const selectedItemsRef = useRef([]);
    const isSearchingRef = useRef(false);
    const snapPoints = useMemo(() => ['95%'], []);
    const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const updateRefresh = (val: boolean) => setRefreshing(val);
    const backGrounds = colors.lightTheme.avatarRandomColors;

    const workspaceData = useAppSelector(getWorkspace);
    const getSellerCustomer = useAppSelector(getSellerCustomerDetail);
    const searchedKey = useAppSelector(getSearchKey);
    const workspaceId = workspaceData.id;
    const { cfa = [] } = getSellerCustomer;
    const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
      useLazyGetAllLocationsQuery();

    const fetchCFAsLoactionApi = () => {
      if (!isSearchingRef.current) {
        fetchCFAsLoaction({
          workspaceId,
          pageNo,
          pageSize: 20,
          sortDirection: 'ASC',
        });
      }
    };

    useEffect(() => {
      setRefreshing(false);
      fetchCFAsLoactionApi();
    }, [pageNo]);

    const debounceSearch = useCallback(
      debounce((searchKey) => {
        isSearchingRef.current = true;
        fetchCFAsLoaction({
          workspaceId,
          searchKey,
        });
      }, 100),
      [searchedKey, workspaceId, fetchCFAsLoaction]
    );

    useEffect(() => {
      if (searchedKey && searchedKey.length > 2) {
        debounceSearch(searchedKey);
      }

      return () => {
        debounceSearch.cancel();
      };
    }, [searchedKey, debounceSearch]);

    useEffect(() => {
      if (
        !config.loading &&
        !config.paginatedLoading &&
        searchedKey === '' &&
        !fetchCFAsLoactionResponse.isFetching &&
        fetchCFAsLoactionResponse.data?.cfas
      ) {
        const currentPageNo = fetchCFAsLoactionResponse.originalArgs?.pageNo;

        let newData: any[] = [];
        if (currentPageNo === 1) {
          newData = fetchCFAsLoactionResponse.data?.cfas;
        } else {
          if (currentPageNo !== lastPageNo) {
            newData = [...cfasData, ...fetchCFAsLoactionResponse.data?.cfas];
          } else {
            newData = cfasData;
          }
        }

        const updatedData = newData.map((item) => ({
          ...item,
          disabledCFA: cfa.some(
            (assignCfa) => item.supplierName === assignCfa.name
          ),
        }));

        setCfasData(updatedData);
        setLastPageNo(currentPageNo);
      }
    }, [fetchCFAsLoactionResponse, config, pageNo]);

    useEffect(() => {
      if (
        searchedKey &&
        fetchCFAsLoactionResponse.isSuccess &&
        fetchCFAsLoactionResponse.data?.cfas
      ) {
        const updatedData = fetchCFAsLoactionResponse.data.cfas.map((item) => ({
          ...item,
          disabledCFA: cfa.some(
            (assignCfa) => item.supplierName === assignCfa.name
          ),
        }));

        setCfasData(updatedData);
      }
    }, [fetchCFAsLoactionResponse, searchedKey]);

    useEffect(() => {
      if (refreshing) {
        resetPageNo();
      }
    }, [refreshing]);

    useEffect(() => {
      paginate(
        fetchCFAsLoactionResponse,
        fetchCFAsLoactionResponse?.data?.cfas,
        () => {}
      );
    }, [fetchCFAsLoactionResponse]);

    const handleEndReached = () => {
      if (!isEmpty(fetchCFAsLoactionResponse?.data?.cfas)) {
        nextPage();
      }
    };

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

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
      >
        <BottomSheetView style={[globalStyles.flex1]}>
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
            </View>

            <AnimatedSearchBar
              placeholder={Strings.SEARCH_WITH_CFA}
              hideCancel
              showSearchIcon
              onCrossIconPress={() => {
                resetPageNo();
                isSearchingRef.current = false;
                fetchCFAsLoactionApi();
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
              data={cfasData}
              renderItem={renderItem}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              onEndReachedThreshold={0.5}
              onEndReached={handleEndReached}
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
                onPress={onPreviewPress}
                text={Strings.PREVIEW}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                disabled={selectedItemsRef.current.length === 0}
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
