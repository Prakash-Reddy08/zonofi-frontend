import React, {
  MutableRefObject,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  View,
  Dimensions,
} from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { Text } from 'react-native';
import _, { min } from 'lodash';
import { Modal } from 'react-bootstrap';
import {
  CategoryEnum,
  DropDownOptions,
  ErrorVariants,
  LoadingSpinner,
  ThemeContext,
  textInputValidate,
} from '@zonofi/shared';
import { isWeb } from '@zonofi/seller-utilities';
import {
  BatchSearchRequest,
  BatchSearchResponse,
  ReturnOrderLine,
  dispatch,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useBatchSearchMutation,
  useCreateReturnMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

export interface BatchFlatList {
  id: string;
  mainText: string;
}

export interface BatchNumberLookupProps {
  productVariantId?: number;
  isMappingPage: boolean;
  customerId: string;
  headDivisionId: string;
  onMappingSuccess?: (ReturnOrderLine: ReturnOrderLine[]) => void;
  uploadReturnFileLine?: ReturnOrderLine;
  disableSearch?: boolean;
  disabled?: boolean;
  initialValue?: DropDownOptions;
  cfaId?: string;
  returnOrderId?: number;
  updateReturnLine?: (
    itemRowId: string | number,
    selectedBatchId: string,
    selectedBatch: any
  ) => void;
  itemRowId?: string | number;
  allMappedProductsBatches?: BatchSearchResponse[];
  category?: string;
}

export const BatchNumberLookup: React.FC<BatchNumberLookupProps> = ({
  productVariantId,
  onMappingSuccess,
  uploadReturnFileLine,
  disableSearch = false,
  disabled = false,
  initialValue,
  cfaId,
  returnOrderId,
  isMappingPage,
  updateReturnLine,
  itemRowId = -1,
  allMappedProductsBatches,
  customerId,
  headDivisionId,
  category = '',
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const DropdownButton = useRef(undefined) as any;

  const modalRef = useRef(null);

  const [batchList, setBatchList] = useState<BatchFlatList[]>([]);
  const [initialBatches, setInitialBatches] = useState<BatchSearchResponse[]>(
    []
  );
  const [focus, setFocus] = useState(false);
  const [dropdown, setDropdown] = useState({ top: 0, left: 0, width: 0 });
  const [searchKey, setSearchKey] = useState('');
  const [options, setOptions] = useState<DropDownOptions[]>([]);
  const [hoverId, setHoverId] = useState('');
  const [selectedItem, setSelectedItem] = useState<DropDownOptions>();
  const listHeight = useMemo(
    () => (min([options.length, 8]) || 1) * 100 + (disableSearch ? 0 : 70),
    [options.length, disableSearch]
  );
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const [manualBatchMap, manualBatchMapResponse] = useCreateReturnMutation();

  const [search, responseSearch] = useBatchSearchMutation();

  const payload: BatchSearchRequest = {
    sellerWorkspace: selectedPrincipal?.sellerId,
    batchCodes: [],
    productVariantIds: [],
    includeProduct: true,
    includeInvoice: true,
    customerId: customerId,
    doPartialSearch: true,
    headDivisionId: headDivisionId,
    category: category,
  };

  useEffect(() => {
    if (!selectedItem && !_.isEmpty(options)) {
      setSelectedItem(options[0]);
    }
  }, [disabled, options, disableSearch, selectedItem]);

  const openDropdown = (): void => {
    if (DropdownButton && DropdownButton.current) {
      const windowHeight = Dimensions.get('window').height;

      DropdownButton?.current?.measure(
        (
          _fx: number,
          _fy: number,
          w: number,
          h: number,
          px: number,
          py: number
        ) => {
          if (windowHeight > py + h + listHeight) {
            setDropdown({ top: py + h, left: px, width: w });
          } else {
            setDropdown({
              top: py - listHeight,
              left: px,
              width: w,
            });
          }
        }
      );

      if (productVariantId) {
        search({
          ...payload,
          doPartialSearch: false,
          productVariantIds: [productVariantId],
          sendErrMsg: false,
        })
          .unwrap()
          .then((res) => {
            setInitialBatches(res?.response);
            const initialBatchList = res?.response?.map((x) => ({
              id: x.id,
              mainText: x.batchCode,
            }));
            setBatchList(initialBatchList);
          });
      }
    }
    setFocus(true);
  };

  const toggleDropdown = (): void => {
    focus ? setFocus(false) : openDropdown();
  };

  const onItemPress = (
    selectedBatchId: string,
    selectedBatchNumber: string
  ) => {
    setSelectedItem({
      id: selectedBatchId,
      mainText: selectedBatchNumber,
    });
    let selectedBatch: BatchSearchResponse | undefined;
    selectedBatch = initialBatches?.find(
      (x) => x.batchCode === selectedBatchNumber
    );
    if (!selectedBatch) {
      selectedBatch = responseSearch?.data?.response?.find(
        (x) => x.batchCode === selectedBatchNumber
      );
    }
    if (!selectedBatch) {
      selectedBatch = allMappedProductsBatches?.find(
        (x) => x.batchCode === selectedBatchNumber
      );
    }

    if (isMappingPage && uploadReturnFileLine) {
      manualBatchMap({
        sellerWorkspace: selectedPrincipal?.sellerId,
        customerId: customerId,
        returnOrderId: returnOrderId,
        cfaId: cfaId,
        importSource: 'upload',
        orderPlacedAt: moment(uploadReturnFileLine.createdAt).format(
          'YYYY/MM/DD'
        ),
        lines: [
          {
            category:
              selectedBatch?.category?.toLowerCase() === 'expired'
                ? CategoryEnum.Expired
                : CategoryEnum.NotExpired,
            quantity: uploadReturnFileLine?.quantity,
            productVariantId: selectedBatch?.productVariantId || 0,
            batchId: selectedBatchId,
            batchCode: selectedBatch?.batchCode,
            returnOrderLineId: uploadReturnFileLine?.id,
            returnType: uploadReturnFileLine?.returnType,
            status: uploadReturnFileLine?.status,
          },
        ],
      });
    } else {
      updateReturnLine &&
        updateReturnLine(itemRowId, selectedBatchId, selectedBatch);
    }
    toggleDropdown();
  };

  const apiErrorHandler = (APIResponse: any) => {
    if (typeof (APIResponse.error as any)?.data?.message?.error === 'string') {
      dispatch(
        showToast({
          message: (APIResponse.error as any)?.data?.message?.error,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    } else {
      dispatch(
        showToast({
          message: 'Something went wrong!',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  };

  useEffect(() => {
    const initialBatchList = initialBatches.map((x) => ({
      id: x.id,
      mainText: x.batchCode,
    }));
    if (searchKey !== '') {
      const temp = initialBatchList.filter((x) =>
        x.mainText.toLowerCase().includes(searchKey.toLowerCase())
      );
      if (temp.length === 0) {
        setBatchList([]);
        search({
          ...payload,
          batchCodes: [searchKey],
        })
          .unwrap()
          .then((res) => {
            console.log('res?.: ', res);
            if (!res?.errorMsg?.length && searchKey !== '') {
              const temp = res?.response?.map((batchObj) => {
                return {
                  id: batchObj?.id,
                  mainText: batchObj?.batchCode,
                };
              });
              if (temp) {
                setBatchList(temp);
              }
            }
          });
      } else {
        setBatchList(temp);
      }
    } else {
      setBatchList(initialBatchList);
    }
  }, [searchKey]);

  useEffect(() => {
    if (initialValue) {
      setSelectedItem(initialValue);
    }
  }, [initialValue]);

  useEffect(() => {
    if (manualBatchMapResponse?.isSuccess && manualBatchMapResponse?.data) {
      onMappingSuccess &&
        onMappingSuccess(manualBatchMapResponse?.data?.returnOrder?.lines);
    }
    if (manualBatchMapResponse?.isError) {
      apiErrorHandler(manualBatchMapResponse);
    }
  }, [manualBatchMapResponse]);

  const renderItem = (item: BatchFlatList) => {
    const textStyle = {
      ...theme.fontConfig.regular,
      fontSize: 16,
      color: theme.text.primary,
    };
    return isWeb() ? (
      <div
        style={{
          display: 'flex',
          flex: 1,
          backgroundColor:
            hoverId === item.id
              ? theme.dropDown.borderColor
              : theme.dropDown.background,
          padding: 5,
          cursor: 'pointer',
          borderRadius: 6,
          flexDirection: 'row',
          alignItems: 'center',
          marginLeft: 5,
          marginRight: 5,
        }}
        onMouseEnter={() => setHoverId(item.id)}
        onMouseLeave={() => setHoverId('')}
        onClick={() => onItemPress(item.id, item.mainText)}
      >
        <Text style={textStyle}>{item.mainText}</Text>
      </div>
    ) : (
      <TouchableOpacity
        onPress={() => onItemPress(item.id, item.mainText)}
        style={{
          flex: 1,
          padding: 5,
          borderRadius: 6,
          alignItems: 'center',
          flexDirection: 'row',
        }}
      >
        <Text style={textStyle}>{item.mainText}</Text>
      </TouchableOpacity>
    );
  };

  function useOutsideAlerter(modalRef: MutableRefObject<any>) {
    useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (modalRef.current) {
          if (!modalRef.current?.dialog?.contains(event.target)) {
            setFocus(false);
          }
        }
      }
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [modalRef]);
  }

  useOutsideAlerter(modalRef);

  return (
    <View>
      <TouchableOpacity
        ref={DropdownButton}
        style={[
          styles.container,
          {
            borderWidth: 1,
            borderColor: theme.dropDown.borderColor,
            backgroundColor: theme.dropDown.background,
          },
        ]}
        disabled={disabled}
        onPress={toggleDropdown}
      >
        {selectedItem ? selectedItem?.icon : options[0]?.icon}
        <Text
          style={[
            {
              width: '90%',
            },
            (selectedItem
              ? selectedItem?.textStyle
              : options[0]?.textStyle) || {
              color: theme.text.primary,
              fontSize: 16,
              ...theme.fontConfig.regular,
              paddingVertical: 5,
            },
          ]}
        >
          {selectedItem ? selectedItem?.mainText : options[0]?.mainText}
        </Text>
        {!disabled ? (
          focus ? (
            <Icon
              type={'antdesign'}
              name={'caretup'}
              size={15}
              color={theme.dropDown.arrow}
              onPress={toggleDropdown}
              style={{ marginRight: 3 }}
            />
          ) : (
            <Icon
              type={'antdesign'}
              name={'caretdown'}
              size={15}
              color={theme.dropDown.arrow}
              onPress={toggleDropdown}
              style={{ marginRight: 3 }}
            />
          )
        ) : null}
      </TouchableOpacity>
      <Modal
        ref={modalRef}
        show={focus}
        onHide={toggleDropdown}
        style={{
          backgroundColor: theme.dropDown.background,
          top: dropdown.top,
          left: dropdown.left,
          width: dropdown.width,
          maxHeight: listHeight,
          position: 'absolute',
          borderRadius: 6,
          boxShadow: '0px 0px 10px #00000040',
          zIndex: 9999,
        }}
      >
        <FlatList
          data={batchList}
          renderItem={({ item }) => renderItem(item)}
          scrollEnabled={true}
          nestedScrollEnabled={true}
          style={{ height: '100%' }}
          contentContainerStyle={{ height: listHeight }}
          ListFooterComponent={
            responseSearch?.isLoading ? (
              <LoadingSpinner
                size={'small'}
                containerStyle={{
                  height: '100%',
                }}
              />
            ) : batchList.length === 0 ? (
              <Text style={styles.searchContainer}>No batches found</Text>
            ) : null
          }
          ListHeaderComponent={
            !disableSearch ? (
              <View style={styles.searchContainer}>
                <Icon
                  type="ionicon"
                  name="search-sharp"
                  color={theme.input.placeHolder}
                  size={16}
                  style={{ marginRight: 4 }}
                />
                <TextInput
                  placeholder="Search"
                  value={searchKey}
                  onChangeText={(text) => {
                    if (textInputValidate(text).success) {
                      setSearchKey(text);
                    }
                  }}
                  placeholderTextColor={theme.input.placeHolder}
                  style={{
                    width: '90%',
                    color: theme.text.primary,
                    fontSize: 16,
                    ...theme.fontConfig.regular,
                    paddingVertical: 5,
                  }}
                  autoFocus
                />
              </View>
            ) : null
          }
        />
      </Modal>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    borderWidth: 1,
    paddingHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 5,
    borderRadius: 4,
    minHeight: 32,
  },
  list: {
    maxHeight: hp(30),
    position: 'absolute',
    width: '100%',
    borderRadius: 6,
    borderTopLeftRadius: 0,
    shadowColor: '#000000',
    shadowRadius: 4,
    shadowOffset: { height: 4, width: 0 },
    shadowOpacity: 0.5,
    zIndex: 9999,
  },
  overlay: {
    width: '100%',
    height: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchContainer: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default BatchNumberLookup;
