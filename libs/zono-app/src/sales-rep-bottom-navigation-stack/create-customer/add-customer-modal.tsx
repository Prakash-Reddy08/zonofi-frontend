import {
  Ref,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  CfaData,
  DivisionItem,
  dispatch,
  getSearchKey,
  getSelectedCfaDivision,
  getWorkspace,
  updateCfaDivisionDetails,
  updateSelectedCfaDivisionDetails,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import {
  AddMemberComponent,
  AnimatedTextInputRef,
  BottomSheetModalWrapper,
  CfaItemView,
  CFAPreviewItem,
  CFAsDivisionComponent,
  colors,
  globalStyles,
  InputKeyboardType,
  mobileNumberValidate,
  MODAL_TYPES,
  Strings,
  valueRequired,
} from '@zonofi/zono-app';
import { debounce, isEmpty, uniqBy } from 'lodash';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AddCustomerModalProps {
  onLeftPress?: () => void;
  loading?: boolean;
  showCfasDivision?: boolean;
  onAddCustomerPress: (val: any, cfaData?: CfaData[]) => void;
}

export const AddCustomerModal = forwardRef(
  (props: AddCustomerModalProps, ref: Ref<BottomSheetModal>) => {
    const { onLeftPress, showCfasDivision = false, onAddCustomerPress } = props;
    const inputRef = useRef<AnimatedTextInputRef>();
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPointsAfterDivision = useMemo(() => ['90%'], []);
    const [modalType, setModalType] = useState(MODAL_TYPES.ADD_CUSTOMER);

    const selectedItemsRef = useRef([]);
    const isSearchingRef = useRef(false);
    const searchedKey = useAppSelector(getSearchKey);
    const [cfasData, setCfasData] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const updateRefresh = (val: boolean) => setRefreshing(val);
    const [cfaDivisionData, setCfaDivisionData] = useState<CfaData[]>([]);

    const selectedCfaDivision = useAppSelector(getSelectedCfaDivision) ?? [];
    const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
      useLazyGetAllLocationsQuery();
    const workspaceData = useAppSelector(getWorkspace);
    const workspaceId = workspaceData.id;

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

        setCfasData(cfasDivisionData);
        dispatch(updateCfaDivisionDetails(cfasDivisionData));
      }
    }, [fetchCFAsLoactionResponse, searchedKey]);

    const inputs = useMemo(
      () => [
        {
          key: 'firmName',
          label: `${Strings.FIRM_NAME} *`,
          keyboardType: InputKeyboardType.TEXT,
          validationRules: [valueRequired],
        },
        {
          key: 'contactName',
          label: `${Strings.CUSTOMER_NAME} *`,
          keyboardType: InputKeyboardType.TEXT,
          validationRules: [valueRequired],
        },
        {
          key: 'mobile',
          label: `${Strings.MOBILE_NUM} *`,
          keyboardType: InputKeyboardType.PHONE,
          prefix: '+91',
          validationRules: [valueRequired, mobileNumberValidate],
          maxLength: 10,
        },
        {
          key: 'customerCode',
          label: `${Strings.CUSTOMER_CODE} *`,
          keyboardType: InputKeyboardType.TEXT,
          validationRules: [valueRequired],
        },
      ],
      []
    );

    const [newCustomerInfo, setNewCustomerInfo] = useState({
      firmName: '',
      contactName: '',
      mobile: '',
      customerCode: '',
    });

    const [errors, setErrors] = useState({
      firmName: true,
      contactName: true,
      mobile: true,
      customerCode: true,
    });

    const isFormValid = useMemo(
      () => !Object.values(errors).some((error) => error === true),
      [errors]
    );

    useEffect(() => {
      if (!isEmpty(selectedCfaDivision)) {
        const updatedData = selectedCfaDivision.map((item: CfaData) => {
          const uniqueDivisions = uniqBy(item.divisionData, 'id');
          const divisionsWithAll = [
            { name: Strings.ALL_DIVISIONS, id: 0, isSelected: false },
            ...uniqueDivisions.map((subItem: any) => ({
              ...subItem,
              showDivision: false,
              isSelected: false,
            })),
          ];
          return { ...item, divisionData: divisionsWithAll };
        });

        //@ts-ignore
        setCfaDivisionData(updatedData);
      }
    }, [selectedCfaDivision]);

    const onChangeText = useCallback((text: string, key: string) => {
      setNewCustomerInfo((prev) => ({
        ...prev,
        [key]: text,
      }));
    }, []);

    const onValidateError = (isValid: boolean, key: string) => {
      setErrors((prev) => ({
        ...prev,
        [key]: !isValid,
      }));
    };

    const onDivisionPress = (
      item: DivisionItem,
      index: number,
      cfaIndex: number
    ) => {
      setCfaDivisionData((prevData) =>
        prevData.map((cfa, prevCfaIndex) => {
          if (prevCfaIndex === cfaIndex) {
            if (item.id === 0) {
              const updatedDivisions = cfa.divisionData.map(
                (division: any) => ({
                  ...division,
                  isSelected: !item.isSelected,
                })
              );
              return { ...cfa, divisionData: updatedDivisions };
            } else {
              const updatedDivisions = cfa.divisionData.map(
                (division: { isSelected: any }, divIndex: number) =>
                  divIndex === index
                    ? { ...division, isSelected: !division.isSelected }
                    : division
              );
              return { ...cfa, divisionData: updatedDivisions };
            }
          }
          return cfa;
        })
      );
    };

    const onRemovePress = (item: any) => {
      const updatedData = cfaDivisionData.filter((cfa) => cfa?.id !== item?.id);
      setCfaDivisionData(updatedData);
      dispatch(updateSelectedCfaDivisionDetails(updatedData));
    };

    const onShowDivisionPress = (index: number) => {
      setCfaDivisionData((prevCfaData) =>
        prevCfaData.map((cfa, idx) => ({
          ...cfa,
          showDivision: idx === index ? !cfa.showDivision : false,
        }))
      );
    };

    const onItemPress = (id: string) => {
      const updatedData = cfasData.map((item: any) =>
        item.id === id ? { ...item, selected: !item.selected } : item
      );
      setCfasData(updatedData);

      const updatedSelectedItems = updatedData.filter((item) => item.selected);
      selectedItemsRef.current = updatedSelectedItems;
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
      setModalType(MODAL_TYPES.ADD_CUSTOMER);
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPointsAfterDivision}
        onBackdropPress={() => {
          setCfaDivisionData([]);
          dispatch(updateSelectedCfaDivisionDetails([]));
          setModalType(MODAL_TYPES.ADD_CUSTOMER);
        }}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
        handleIndicatorStyle={{
          width: 100,
          backgroundColor: colors['lightTheme'].silverSand,
        }}
        onBackAction={() => {}}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={[globalStyles.flex1]}>
            {modalType === MODAL_TYPES.ADD_CUSTOMER ? (
              <AddMemberComponent
                onLeftPress={() => {
                  setNewCustomerInfo({
                    firmName: '',
                    contactName: '',
                    mobile: '',
                    customerCode: '',
                  });
                  setCfaDivisionData([]);
                  dispatch(updateSelectedCfaDivisionDetails([]));
                  setModalType(MODAL_TYPES.ADD_CUSTOMER);
                  onLeftPress?.();
                }}
                inputs={inputs}
                errors={errors}
                inputRef={inputRef}
                newCustomerInfo={newCustomerInfo}
                onChangeText={onChangeText}
                onValidateError={onValidateError}
                showCfasDivision={false}
                temMemberData={[]}
                onSelectTemMemberPress={() => {
                  setModalType(MODAL_TYPES.TEAM_MEMBER);
                }}
                cfaDivisionData={cfaDivisionData ?? []}
                onSelectCfaPress={() => {
                  setModalType(MODAL_TYPES.CFA_DIVISION);
                }}
                renderTeamItem={() => <></>}
                renderCfaItem={({ item, index }) => (
                  <CFAPreviewItem
                    item={item}
                    index={index}
                    onDivisionPress={onDivisionPress}
                    onRemovePress={onRemovePress}
                    handleShowDivisionPress={onShowDivisionPress}
                  />
                )}
                onAddCustomerPress={onAddCustomerPress}
                isFormValid={isFormValid}
              />
            ) : (
              <CFAsDivisionComponent
                onLeftPress={() => {
                  selectedItemsRef.current = [];
                  setModalType(MODAL_TYPES.ADD_CUSTOMER);
                }}
                renderAllItem={({ item, index }) => (
                  <CfaItemView
                    item={item}
                    index={index}
                    onItemPress={onItemPress}
                    isLast={index === cfasData?.length - 1}
                  />
                )}
                onAssignCfaPress={onAssignCfaPress}
                buttonText={`Assign ${selectedItemsRef.current?.length} CFAs`}
                onSearchClearPress={() => {
                  isSearchingRef.current = false;
                  fetchCFAsLoactionApi();
                }}
                onSearchTextChange={(text) => {
                  if (text === '' && searchedKey === '') {
                    fetchCFAsLoactionApi();
                  }
                }}
                cfasData={cfasData ?? []}
                isDisabled={selectedItemsRef.current?.length === 0}
                refreshing={refreshing}
                onRefresh={() => updateRefresh(true)}
              />
            )}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
