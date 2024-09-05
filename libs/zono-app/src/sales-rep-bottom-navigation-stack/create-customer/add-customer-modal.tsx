import { Ref, forwardRef, useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  dispatch,
  getSearchKey,
  getWorkspace,
  updateSelectedCfaDivisionDetails,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  Location,
  DivisionDaum,
  useCreateCustomerMutation,
  useLazyGetChannelMembersSentInviteQuery,
  showToast,
  useAssignTeamMemberOrCustomerMutation,
  updateAllSelectedItem,
  getAllSelectedItems,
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
  ErrorVariants,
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
    // Refs
    const inputRef = useRef<AnimatedTextInputRef>();

    // Safe area insets
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;

    // State
    const [modalType, setModalType] = useState(MODAL_TYPES.ADD_CUSTOMER);
    const [cfasData, setCfasData] = useState([]);
    const [cfaDivisionData, setCfaDivisionData] = useState<Location[]>([]);
    const [teamMemberData, setTeamMemeberData] = useState([]);
    const [selectedTeamMemberData, SetSelectedTeamMemberData] = useState([]);
    const [loading, setLoading] = useState(false);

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

    // Hooks
    const searchedKey = useAppSelector(getSearchKey);
    const workspaceData = useAppSelector(getWorkspace);
    const workspaceId = workspaceData.id;

    // API Queries
    const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
      useLazyGetAllLocationsQuery();
    const [createCustomerAPI, createCustomerAPIResponse] =
      useCreateCustomerMutation();
    const [fetchTeamMembers, fetchTeamMembersResponse] =
      useLazyGetChannelMembersSentInviteQuery();
    const [assignTeamMember, assignTeamMemberResponse] =
      useAssignTeamMemberOrCustomerMutation();

    const allSelectedItems = useAppSelector(getAllSelectedItems);

    // Configurations
    const activeOffsetY = [-300, 300];
    const snapPoints = useMemo(() => ['90%'], []);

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

    useEffect(() => {
      if (modalType === MODAL_TYPES.CFA_DIVISION) {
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
      }
    }, [searchedKey, modalType]);

    useEffect(() => {
      if (modalType === MODAL_TYPES.SELECT_MEMBER) {
        fetchTeamMembers({
          workspaceId: workspaceId,
          includeInactive: true,
          includePendingInvites: true,
          includeTeamCustomersMapping: true,
        });
      }
    }, [modalType]);

    useEffect(() => {
      if (
        fetchCFAsLoactionResponse.isSuccess &&
        fetchCFAsLoactionResponse.data?.cfas
      ) {
        const cfasData = fetchCFAsLoactionResponse.data?.cfas;
        setCfasData(cfasData);
      }
    }, [fetchCFAsLoactionResponse, searchedKey]);

    useEffect(() => {
      if (fetchTeamMembersResponse.isSuccess && fetchTeamMembersResponse.data) {
        const teamMemberData = fetchTeamMembersResponse.data;
        const notTheAdminData = teamMemberData?.filter(
          (item) => item.userType !== null
        );

        if (searchedKey?.length > 2) {
          const filteredData = notTheAdminData?.filter((teamMember) => {
            return (
              teamMember?.name
                ?.toLowerCase()
                ?.includes(searchedKey.toLowerCase()) ||
              teamMember?.mobile?.includes(searchedKey) ||
              teamMember?.userType
                ?.toLowerCase()
                ?.includes(searchedKey.toLowerCase())
            );
          });

          setTeamMemeberData(filteredData);
        } else {
          setTeamMemeberData(notTheAdminData);
        }
      }
    }, [fetchTeamMembersResponse, searchedKey]);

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
        dispatch(updateAllSelectedItem({}));
        setModalType(MODAL_TYPES.TEAM_MEMBER);
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.CUSTOMER_ADDED,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      } else if (createCustomerAPIResponse.isError) {
        setLoading(false);
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.SOMETHING_WENT_WRONG,
            responseStatus: 'ERROR',
            type: ErrorVariants.DANGER,
          })
        );
      }
    }, [createCustomerAPIResponse]);

    useEffect(() => {
      if (assignTeamMemberResponse.isSuccess) {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.MEMEBER_ASSIGNED,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
        dispatch(updateAllSelectedItem({}));
        setTimeout(() => {
          setModalType(MODAL_TYPES.ADD_CUSTOMER);
          setCfaDivisionData([]);
          SetSelectedTeamMemberData([]);
          //@ts-ignore
          ref.current?.dismiss();
          onAddCustomerPress?.();
        }, 1000);
      }
    }, [assignTeamMemberResponse]);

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
      if (modalType === MODAL_TYPES.ADD_CUSTOMER) {
        const updatedData = cfaDivisionData.filter(
          (cfa) => cfa?.id !== item?.id
        );
        setCfaDivisionData(updatedData);
      } else {
        const updatedData = selectedTeamMemberData.filter(
          (teamItem) => teamItem?.id !== item?.id
        );
        SetSelectedTeamMemberData(updatedData);
      }
      dispatch(updateAllSelectedItem(item));
    };

    const onShowDivisionPress = (index: number) => {
      setCfaDivisionData((prevCfaData) =>
        prevCfaData.map((cfa, idx) => ({
          ...cfa,
          showDivision: idx === index ? !cfa.showDivision : false,
        }))
      );
    };

    const onItemPress = (item: any) => {
      dispatch(updateAllSelectedItem(item));
    };

    const onAssignCfaPress = () => {
      if (modalType === MODAL_TYPES.CFA_DIVISION) {
        const updatedData = allSelectedItems?.map((item: Location) => {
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
      } else {
        SetSelectedTeamMemberData(allSelectedItems);
        setModalType(MODAL_TYPES.TEAM_MEMBER);
      }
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
        telephone: '091' + newCustomerInfo?.mobile,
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

      const handleApiCall = (
        cfaData: { cfaCode: string; divisionCodes: { code: string }[] }[]
      ) => {
        createCustomerAPI({
          workspaceId: workspaceId as string,
          body: {
            senderWorkspaceId: workspaceId as string,
            phone: '091' + (newCustomerInfo?.mobile || ''),
            customerDetails,
            cfa: cfaData,
          },
        });
      };

      if (!showCfasDivision) {
        if (cfasData.length > 0) {
          handleApiCall(CfaData);
        } else {
          dispatch(
            showToast({
              canDisplay: true,
              message: Strings.SELECT_CFAS_DIVISION,
              responseStatus: 'ERROR',
              type: ErrorVariants.DANGER,
            })
          );
          setLoading(false);
        }
      } else {
        handleApiCall([]);
      }
    };

    const onSaveTeamMember = () => {
      const newAssignedTeam = selectedTeamMemberData.map((member) => member.id);
      assignTeamMember({
        workspaceId: workspaceId,
        customerIds: [createCustomerAPIResponse?.data?.customer?.id],
        teamMemberIds: newAssignedTeam,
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
              isFormValid={
                !newCustomerInfo.contactName ||
                !newCustomerInfo.firmName ||
                !newCustomerInfo.customerCode ||
                !newCustomerInfo.mobile
              }
              isLoading={loading}
            />
          );
        case MODAL_TYPES.SELECT_MEMBER:
          return (
            <CFAsDivisionComponent
              onLeftPress={() => {
                setTeamMemeberData([]);
                setModalType(MODAL_TYPES.TEAM_MEMBER);
              }}
              renderAllItem={({ item, index }) => (
                <CfaItemView
                  item={item}
                  index={index}
                  onItemPress={onItemPress}
                  isLast={index === teamMemberData?.length - 1}
                  type={modalType}
                />
              )}
              onAssignCfaPress={onAssignCfaPress}
              buttonText={`Assign ${allSelectedItems?.length} Members`}
              cfasData={teamMemberData ?? []}
              isDisabled={allSelectedItems?.length === 0}
              modalType={modalType}
              loaderShimmer={fetchTeamMembersResponse.isLoading}
            />
          );
        case MODAL_TYPES.CFA_DIVISION:
          return (
            <CFAsDivisionComponent
              onLeftPress={() => {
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
              buttonText={`Assign ${allSelectedItems?.length} CFAs`}
              cfasData={cfasData ?? []}
              isDisabled={allSelectedItems?.length === 0}
              modalType={modalType}
              loaderShimmer={fetchCFAsLoactionResponse?.isLoading}
            />
          );
        case MODAL_TYPES.TEAM_MEMBER:
          return (
            <TeamMemberComponent
              selectedTeamMembersData={selectedTeamMemberData}
              onSavePress={onSaveTeamMember}
              renderMemberItem={({ item, index }) => (
                <CfaItemView
                  item={item}
                  index={index}
                  isLast={index === selectedTeamMemberData?.length - 1}
                  type={modalType}
                  requireCheckbox={false}
                  isDisabled
                  requireRemove
                  onRemovePress={onRemovePress}
                />
              )}
              onSelectMmeberPress={() =>
                setModalType(MODAL_TYPES.SELECT_MEMBER)
              }
              isSaveDisabled={isEmpty(selectedTeamMemberData)}
              isLoading={assignTeamMemberResponse.isLoading}
              customerName={
                createCustomerAPIResponse?.data &&
                createCustomerAPIResponse?.data?.customer?.customerDetails
                  ?.companyName
              }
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
          if (modalType === MODAL_TYPES.ADD_CUSTOMER) {
            return;
          } else {
            setCfaDivisionData([]);
            dispatch(updateSelectedCfaDivisionDetails([]));
            setModalType(MODAL_TYPES.ADD_CUSTOMER);
          }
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
