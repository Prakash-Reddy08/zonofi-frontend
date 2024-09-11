import { useRef, useEffect, useMemo, useState, Ref } from 'react';
import { useSelector } from 'react-redux';
import {
  getSearchKey,
  getWorkspace,
  useLazyGetAllLocationsQuery,
  Location,
  DivisionDaum,
  useCreateCustomerMutation,
  useLazyGetChannelMembersSentInviteQuery,
  showToast,
  useAssignTeamMemberOrCustomerMutation,
  updateAllSelectedItem,
  getAllSelectedItems,
  getDivisionListData,
  useLazyGetDivisionsQuery,
  updateShowDivisionIdsData,
  updateSelectedCfaWithDivisions,
  removeCfaItem,
  getSelectedCfaWithDivisions,
  clearSelectedCfaWithDivisions,
  dispatch,
} from '@zonofi/seller-rtk-store';
import {
  Strings,
  InputKeyboardType,
  mobileNumberValidate,
  valueRequired,
  ErrorVariants,
  AnimatedTextInputRef,
  MODAL_TYPES,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface useAddCustomerModalRequest {
  showCfasDivision: boolean;
  addCustomerPress: () => void;
  ref: Ref<BottomSheetModal>;
}

export const useAddCustomerModal = (props: useAddCustomerModalRequest) => {
  const { showCfasDivision = false, addCustomerPress, ref } = props;

  // Refs
  const inputRef = useRef<AnimatedTextInputRef>();

  // State
  const [modalType, setModalType] = useState(MODAL_TYPES.ADD_CUSTOMER);
  const [cfasData, setCfasData] = useState([]);
  const [cfaDivisionData, setCfaDivisionData] = useState<Location[]>([]);
  const [teamMemberData, setTeamMemberData] = useState([]);
  const [selectedTeamMemberData, setSelectedTeamMemberData] = useState([]);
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

  // Selectors
  const searchedKey = useSelector(getSearchKey);
  const workspaceData = useSelector(getWorkspace);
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
  const [divisionsAPI] = useLazyGetDivisionsQuery();

  const allSelectedItems = useSelector(getAllSelectedItems);
  const divisionData = useSelector(getDivisionListData);
  const selectedCfaDivisions = useSelector(getSelectedCfaWithDivisions);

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

  // Handlers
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
    divisionsAPI({
      workspaceId,
    });
  }, []);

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
        workspaceId,
        includeInactive: true,
        includePendingInvites: true,
        includeTeamCustomersMapping: true,
      });
    }
  }, [modalType, fetchTeamMembers, workspaceId]);

  useEffect(() => {
    if (
      fetchCFAsLoactionResponse.isSuccess &&
      fetchCFAsLoactionResponse.data?.cfas
    ) {
      setCfasData(fetchCFAsLoactionResponse.data.cfas);
    }
  }, [fetchCFAsLoactionResponse]);

  useEffect(() => {
    if (fetchTeamMembersResponse.isSuccess && fetchTeamMembersResponse.data) {
      const teamMembers = fetchTeamMembersResponse.data.filter(
        (item) => item.userType !== null
      );
      if (searchedKey?.length > 2) {
        setTeamMemberData(
          teamMembers.filter((member) =>
            [
              member.name?.toLowerCase(),
              member.mobile,
              member.userType?.toLowerCase(),
            ].some((field) => field?.includes(searchedKey.toLowerCase()))
          )
        );
      } else {
        setTeamMemberData(teamMembers);
      }
    }
  }, [fetchTeamMembersResponse, searchedKey]);

  useEffect(() => {
    if (createCustomerAPIResponse.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.USER_CREATED,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
      setTimeout(() => {
        setLoading(false);
        setNewCustomerInfo({
          firmName: '',
          contactName: '',
          mobile: '',
          customerCode: '',
        });
        dispatch(updateAllSelectedItem({}));
        setModalType(MODAL_TYPES.TEAM_MEMBER);
      }, 1000);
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
  }, [createCustomerAPIResponse, dispatch]);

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
      dispatch(clearSelectedCfaWithDivisions());
      setTimeout(() => {
        setCfaDivisionData([]);
        setSelectedTeamMemberData([]);
        //@ts-ignore
        ref?.current?.dismiss();
        addCustomerPress?.();
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.USER_CREATED,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
        setModalType(MODAL_TYPES.ADD_CUSTOMER);
      }, 1000);
    }
  }, [assignTeamMemberResponse]);

  const onDivisionPress = (cfa: Location, division: DivisionDaum) => {
    dispatch(
      updateSelectedCfaWithDivisions({
        cfa,
        division,
        type: 'single',
      })
    );
  };

  const onRemovePress = (item: any) => {
    if (modalType === MODAL_TYPES.ADD_CUSTOMER) {
      setCfaDivisionData((prev) => prev.filter((cfa) => cfa?.id !== item?.id));
      dispatch(removeCfaItem(item));
    } else {
      setSelectedTeamMemberData((prev) =>
        prev.filter((teamItem) => teamItem?.id !== item?.id)
      );
    }
    dispatch(updateAllSelectedItem(item));
  };

  const onShowDivisionPress = (item: Location) => {
    dispatch(updateShowDivisionIdsData({ idToCheck: item.id }));
  };

  const onItemPress = (item: any) => {
    dispatch(updateAllSelectedItem(item));
  };

  const onAssignCfaPress = () => {
    if (modalType === MODAL_TYPES.CFA_DIVISION) {
      const processedData = allSelectedItems.map((item) => ({
        id: item.id,
        supplierName: item.supplierName,
        fulfillmentLocationCode: item.fulfillmentLocationCode,
        divisionData: divisionData.divisions.map((division) => ({
          ...division,
          isActive: division.isActive ?? true,
        })),
      }));
      setCfaDivisionData(processedData);
      dispatch(updateShowDivisionIdsData({ items: allSelectedItems }));
      setModalType(MODAL_TYPES.ADD_CUSTOMER);
    } else {
      setSelectedTeamMemberData(allSelectedItems);
      setModalType(MODAL_TYPES.TEAM_MEMBER);
    }
  };

  const onAddCustomer = () => {
    setLoading(true);
    const newCfaData = selectedCfaDivisions.map((cfa) => ({
      cfaCode: cfa.fulfillmentLocationCode,
      divisionCodes: cfa.division
        .filter((division) => division.id !== '0' && division.code !== '')
        .map((division) => ({ code: division.code })),
    }));

    const customerDetails = {
      telephone: '091' + newCustomerInfo.mobile,
      email: '',
      CSTNumber: '',
      gstin: '',
      distributorCode: newCustomerInfo.customerCode,
      name: newCustomerInfo.contactName,
      companyName: newCustomerInfo.firmName,
      physicalAddress: { address1: '', address2: '' },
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
        workspaceId,
        body: {
          senderWorkspaceId: workspaceId,
          phone: '091' + newCustomerInfo.mobile,
          customerDetails,
          cfa: cfaData,
        },
      });
    };

    const hasValidCfaData =
      newCfaData.length > 0 &&
      newCfaData.every((cfa) => cfa.divisionCodes.length > 0);

    if (!showCfasDivision) {
      if (hasValidCfaData) {
        handleApiCall(newCfaData);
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
      workspaceId,
      customerIds: [createCustomerAPIResponse?.data?.customer?.id],
      teamMemberIds: newAssignedTeam,
    });
  };

  return {
    inputRef,
    modalType,
    setModalType,
    cfasData,
    setCfasData,
    cfaDivisionData,
    setCfaDivisionData,
    setNewCustomerInfo,
    teamMemberData,
    selectedTeamMemberData,
    setTeamMemberData,
    loading,
    newCustomerInfo,
    errors,
    inputs,
    onChangeText,
    onValidateError,
    onDivisionPress,
    onRemovePress,
    onShowDivisionPress,
    onItemPress,
    onAssignCfaPress,
    onAddCustomer,
    onSaveTeamMember,
    createCustomerAPIResponse,
    assignTeamMemberResponse,
    allSelectedItems,
    divisionData,
    selectedCfaDivisions,
    searchedKey,
    fetchCFAsLoactionResponse,
    fetchTeamMembersResponse,
  };
};
