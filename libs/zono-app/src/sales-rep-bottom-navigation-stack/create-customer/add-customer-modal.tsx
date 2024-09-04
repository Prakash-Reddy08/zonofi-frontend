import { Ref, forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  DivisionItem,
  dispatch,
  getSearchKey,
  getWorkspace,
  updateSelectedCfaDivisionDetails,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  Location,
  DivisionDaum,
  CreateCustomerRequest,
  useCreateCustomerMutation,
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
  TeamMemberComponent,
} from '@zonofi/zono-app';
import { isEmpty, uniqBy } from 'lodash';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface AddCustomerModalProps {
  onLeftPress?: () => void;
  showCfasDivision?: boolean;
  onAddCustomerPress: () => void;
}

export const AddCustomerModal = forwardRef(
  (props: AddCustomerModalProps, ref: Ref<BottomSheetModal>) => {
    const { onLeftPress, showCfasDivision = false, onAddCustomerPress } = props;
    const inputRef = useRef<AnimatedTextInputRef>();
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['90%'], []);
    const [modalType, setModalType] = useState(MODAL_TYPES.ADD_CUSTOMER);

    const selectedItemsRef = useRef([]);
    const searchedKey = useAppSelector(getSearchKey);
    const [cfasData, setCfasData] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const updateRefresh = (val: boolean) => setRefreshing(val);
    const [cfaDivisionData, setCfaDivisionData] = useState<Location[]>([]);
    const [loading, setLoading] = useState(false);

    const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
      useLazyGetAllLocationsQuery();
    const workspaceData = useAppSelector(getWorkspace);
    const workspaceId = workspaceData.id;
    const [createCustomerAPI, createCustomerAPIResponse] =
      useCreateCustomerMutation();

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

    useEffect(() => {
      if (searchedKey?.length > 2) {
        fetchCFAsLoaction({
          workspaceId,
          searchKey: searchedKey,
        });
      } else if (modalType === MODAL_TYPES.CFA_DIVISION) {
        fetchCFAsLoaction({
          workspaceId,
        });
      }
    }, [searchedKey, modalType]);

    useEffect(() => {
      if (
        fetchCFAsLoactionResponse.isSuccess &&
        fetchCFAsLoactionResponse.data?.cfas
      ) {
        const cfasData = fetchCFAsLoactionResponse.data?.cfas;
        if (searchedKey?.length > 2 || isEmpty(cfaDivisionData)) {
          setCfasData(cfasData);
        } else {
          const updatedCfasData = cfasData?.map((cfaItem) => {
            const isSelected = cfaDivisionData.some(
              (cfaDivisionItem) => cfaDivisionItem?.id === cfaItem?.id
            );
            return {
              ...cfaItem,
              selected: isSelected ? true : false,
            };
          });
          selectedItemsRef.current.length = cfaDivisionData?.length ?? 0;
          setCfasData(updatedCfasData);
        }
      }
    }, [fetchCFAsLoactionResponse, searchedKey]);

    useEffect(() => {
      if (
        createCustomerAPIResponse.isSuccess &&
        createCustomerAPIResponse.data
      ) {
        setLoading(false);
        setNewCustomerInfo({
          firmName: '',
          contactName: '',
          mobile: '',
          customerCode: '',
        });
        onAddCustomerPress?.();
      }
    }, [createCustomerAPIResponse]);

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

    const onChangeText = (text: string, key: string) => {
      setNewCustomerInfo((prev) => ({
        ...prev,
        [key]: text,
      }));
    };

    const onValidateError = (isValid: boolean, key: string) => {
      setErrors((prev) => ({
        ...prev,
        [key]: !isValid,
      }));
    };

    const onDivisionPress = (
      item: DivisionDaum,
      index: number,
      cfaIndex: number
    ) => {
      setCfaDivisionData((prevData) =>
        prevData.map((cfa, prevCfaIndex) => {
          if (prevCfaIndex === cfaIndex) {
            if (item.id === '0') {
              const updatedDivisions = cfa.divisionData.map(
                (division: any) => ({
                  ...division,
                  isSelected: !item.isSelected,
                })
              );
              return { ...cfa, divisionData: updatedDivisions };
            } else {
              const updatedDivisions = cfa.divisionData.map(
                (division: DivisionDaum, divIndex: number) =>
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
      selectedItemsRef.current.length =
        updatedData.filter((item) => item.selected).length ?? 0;
    };

    const onAssignCfaPress = () => {
      const updatedItems = cfasData.filter((item) => item.selected);
      const updatedData = updatedItems.map((item: Location) => {
        const uniqueDivisions = uniqBy(item.divisionData, 'id');
        const divisionsWithAll = [
          { name: Strings.ALL_DIVISIONS, id: '0', isSelected: false },
          ...uniqueDivisions.map((subItem: any) => ({
            ...subItem,
            showDivision: false,
            isSelected: false,
          })),
        ];
        return { ...item, divisionData: divisionsWithAll };
      });
      setCfaDivisionData(updatedData);
      setModalType(MODAL_TYPES.ADD_CUSTOMER);
    };

    const onAddCustomer = () => {
      setLoading(true);
      const CfaData = cfaDivisionData
        ?.map((cfa) => ({
          cfaCode: cfa?.fulfillmentLocationCode,
          divisionCodes: cfa?.divisionData
            ?.filter((division) => division?.id && division?.isSelected)
            .map((division) => ({ code: division?.code })),
        }))
        .filter((cfa) => cfa?.divisionCodes?.length);

      const customerDetails = {
        telephone: newCustomerInfo?.mobile,
        email: '',
        CSTNumber: '',
        gstin: '',
        distributorCode: newCustomerInfo?.customerCode,
        name: newCustomerInfo?.contactName,
        companyName: newCustomerInfo?.firmName,
        physicalAddress: {
          address1: '',
          address2: '',
        },
        shippingAddress: {
          shippingAddress1: '',
          shippingAddress2: '',
          city: '',
          state: '',
          countryCode: 'IN',
          pincode: '',
        },
        postalCode: '',
        stateCode: '',
        countryCode: 'IN',
        cityName: '',
        grossCreditLimit: 0,
        creditLimitPeriod: 0,
      };

      const newCustomer: CreateCustomerRequest = {
        senderWorkspaceId: workspaceId as string,
        phone: newCustomerInfo?.mobile || '',
        customerDetails,
        cfa: showCfasDivision ? [] : CfaData || [],
      };

      createCustomerAPI({
        workspaceId: workspaceId as string,
        body: newCustomer,
      });
    };

    const renderComponent = () => {
      switch (modalType) {
        case MODAL_TYPES.ADD_CUSTOMER:
          return (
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
              showCfasDivision={showCfasDivision}
              cfaDivisionData={cfaDivisionData ?? []}
              onSelectCfaPress={() => {
                setModalType(MODAL_TYPES.CFA_DIVISION);
              }}
              renderCfaItem={({ item, index }) => (
                <CFAPreviewItem
                  item={item}
                  index={index}
                  onDivisionPress={onDivisionPress}
                  onRemovePress={onRemovePress}
                  handleShowDivisionPress={onShowDivisionPress}
                />
              )}
              onAddCustomerPress={onAddCustomer}
              //onAddCustomerPress={() => setModalType(MODAL_TYPES.TEAM_MEMBER)}
              isFormValid={
                !newCustomerInfo.contactName ||
                !newCustomerInfo.firmName ||
                !newCustomerInfo.customerCode ||
                !newCustomerInfo.mobile
              }
              isLoading={loading}
            />
          );
        case MODAL_TYPES.CFA_DIVISION:
          return (
            <CFAsDivisionComponent
              onLeftPress={() => {
                selectedItemsRef.current.length = 0;
                setCfasData([]);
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
              cfasData={cfasData ?? []}
              isDisabled={selectedItemsRef.current?.length === 0}
              refreshing={refreshing}
              onRefresh={() => updateRefresh(true)}
            />
          );
        case MODAL_TYPES.TEAM_MEMBER:
          return (
            <TeamMemberComponent
              teamMembersData={[]}
              onSavePress={() => {}}
              renderMemberItem={({ item, index }) => <></>}
              onSelectMmeberPress={() => {}}
            />
          );
        default:
          return <></>;
      }
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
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
          key={modalType}
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <View style={[globalStyles.flex1]}>{renderComponent()}</View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
