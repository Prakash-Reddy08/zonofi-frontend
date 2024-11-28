import { Ref, useEffect, useMemo, useState } from 'react';
import { ErrorVariants, InputKeyboardType, MODAL_TYPES } from '../../types';
import {
  DivisionDaum,
  clearSelectedCfaWithDivisions,
  dispatch,
  getAllSelectedItems,
  getDivisionListData,
  getSearchKey,
  getSelectedCfaWithDivisions,
  getWorkspace,
  removeCfaItem,
  showToast,
  updateAllSelectedItem,
  updateSelectedCfaWithDivisions,
  updateShowDivisionIdsData,
  useAppSelector,
  useAssignTeamMemberOrCustomerMutation,
  useCreateCustomerMutation,
  useLazyGetAllLocationsQuery,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetDivisionsQuery,
  Location,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../constants';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  mobileNumberValidate,
  valueRequired,
  nameLenValidation,
} from '@zonofi/common';

interface UseCreateCustomerModalParams {
  ref: Ref<BottomSheetModal>;
  hasDefaultCfas?: boolean;
  onAddCustomerPress: () => void;
}

export const useCreateCustomerModal = ({
  ref,
  hasDefaultCfas = false,
  onAddCustomerPress,
}: UseCreateCustomerModalParams) => {
  // State
  const [modalType, setModalType] = useState(MODAL_TYPES.ADD_CUSTOMER);
  const [cfasData, setCfasData] = useState([]);
  const [cfaDivisionData, setCfaDivisionData] = useState<Location[]>([]);
  const [teamMemberData, setTeamMemeberData] = useState([]);
  const [selectedTeamMemberData, SetSelectedTeamMemberData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasDefaultDivision, setHasDefaultDivision] = useState(false);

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
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();

  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const divisionData = useAppSelector(getDivisionListData);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);

  const inputs = useMemo(
    () => [
      {
        key: 'firmName',
        label: `${Strings.FIRM_NAME} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired, nameLenValidation],
      },
      {
        key: 'contactName',
        label: `${Strings.CUSTOMER_NAME} *`,
        keyboardType: InputKeyboardType.TEXT,
        validationRules: [valueRequired, nameLenValidation],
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
        workspaceId: workspaceId,
        includeInactive: true,
        includePendingInvites: true,
        includeTeamCustomersMapping: true,
      });
    }
  }, [modalType]);

  useEffect(() => {
    if (
      divisionsAPIResponse.isSuccess &&
      divisionsAPIResponse.data?.divisions
    ) {
      const divisionData = divisionsAPIResponse.data.divisions;
      let showDivision = divisionData.some((item) => item.isDefault === true);
      setHasDefaultDivision(showDivision);
    }
  }, [divisionsAPIResponse]);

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
      dispatch(clearSelectedCfaWithDivisions());
      setTimeout(() => {
        setCfaDivisionData([]);
        SetSelectedTeamMemberData([]);
        //@ts-ignore
        ref.current?.dismiss();
        onAddCustomerPress?.();
        dispatch(
          showToast({
            canDisplay: true,
            message: 'User Created Successfully',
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
      const updatedData = cfaDivisionData.filter((cfa) => cfa?.id !== item?.id);
      dispatch(removeCfaItem(item));
      setCfaDivisionData(updatedData);
    } else {
      const updatedData = selectedTeamMemberData.filter(
        (teamItem) => teamItem?.id !== item?.id
      );
      SetSelectedTeamMemberData(updatedData);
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
            divisionData: divisionData.divisions.map((division) => ({
              ...division,
              isActive: division.isActive ?? true,
            })),
          };
        }
      );
      setCfaDivisionData(processedData);
      dispatch(updateShowDivisionIdsData({ items: allSelectedItems }));
      setModalType(MODAL_TYPES.ADD_CUSTOMER);
    } else {
      SetSelectedTeamMemberData(allSelectedItems);
      setModalType(MODAL_TYPES.TEAM_MEMBER);
    }
  };

  const onAddCustomer = () => {
    setLoading(true);
    const newCfaData = selectedCfaDivisions.map((cfa) => ({
      cfaCode: cfa.fulfillmentLocationCode,
      divisionCodes: cfa.division
        .filter((division) => division.id !== '0' && division.code !== '')
        .map((division) => ({
          code: division.code,
        })),
    }));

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

    const hasValidCfaData =
      newCfaData.length > 0 &&
      newCfaData.every((cfa) => cfa.divisionCodes.length > 0);

    if (!hasDefaultCfas && !hasDefaultDivision) {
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
      workspaceId: workspaceId,
      customerIds: [createCustomerAPIResponse?.data?.customer?.id],
      teamMemberIds: newAssignedTeam,
    });
  };

  return {
    onItemPress,
    modalType,
    setModalType,
    setNewCustomerInfo,
    setCfaDivisionData,
    inputs,
    errors,
    newCustomerInfo,
    onChangeText,
    onValidateError,
    cfaDivisionData,
    onDivisionPress,
    onRemovePress,
    onShowDivisionPress,
    onAddCustomer,
    loading,
    setTeamMemeberData,
    teamMemberData,
    onAssignCfaPress,
    allSelectedItems,
    fetchTeamMembersResponse,
    setCfasData,
    cfasData,
    divisionData,
    fetchCFAsLoactionResponse,
    selectedTeamMemberData,
    onSaveTeamMember,
    assignTeamMemberResponse,
    createCustomerAPIResponse,
    hasDefaultDivision,
  };
};
