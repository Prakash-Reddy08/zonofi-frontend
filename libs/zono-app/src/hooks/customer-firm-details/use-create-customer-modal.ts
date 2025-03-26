import React from 'react';
import { Ref, useEffect, useMemo, useState } from 'react';
import { InputKeyboardType, MODAL_TYPES } from '../../types';
import {
  DivisionDaum,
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
  useLazyGetAllLocationsQuery,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetDivisionsQuery,
  Location,
  updateSelectedCfaDivisionDetails,
  clearShowDivisionIds,
  TeamMember,
  useAddCustomersMutation,
  ErrorVariants,
  hideToast,
  clearSelectedCfaWithDivisions,
  getUserData,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../constants';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  mobileNumberValidate,
  valueRequired,
  nameLenValidation,
} from '@zonofi/common';
import { useFocusEffect } from '@react-navigation/native';

interface UseCreateCustomerModalParams {
  ref: Ref<BottomSheetModal>;
  hasDefaultCfas?: boolean;
}

export const useCreateCustomerModal = ({
  ref,
  hasDefaultCfas = false,
}: UseCreateCustomerModalParams) => {
  // State
  const [modalType, setModalType] = useState(MODAL_TYPES.ADD_CUSTOMER);
  const [cfasData, setCfasData] = useState<Location[]>([]);
  const [cfaDivisionData, setCfaDivisionData] = useState<Location[]>([]);
  const [teamMemberData, setTeamMemeberData] = useState<TeamMember[]>([]);
  const [selectedTeamMemberData, SetSelectedTeamMemberData] = useState<
    Location[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [hasDefaultDivision, setHasDefaultDivision] = useState(false);
  const [isMemberAssignedCalled, setIsMemberAssignedCalled] = useState(false);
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
  const searchedKey = useAppSelector(getSearchKey) ?? '';
  const workspaceData = useAppSelector(getWorkspace);
  const userData = useAppSelector(getUserData);
  const workspaceId = workspaceData.id;

  // API Queries
  const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
    useLazyGetAllLocationsQuery();
  const [createCustomersAPI, createCustomersAPIResponse] =
    useAddCustomersMutation();
  const [fetchTeamMembers, fetchTeamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [assignTeamMember, assignTeamMemberResponse] =
    useAssignTeamMemberOrCustomerMutation();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();

  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const divisionData = useAppSelector(getDivisionListData);
  const selectedCfaDivisions = useAppSelector(getSelectedCfaWithDivisions);
  const loggedInUserType = useGetLoggedInUserType();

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
      isNoCache: true,
    });
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      setModalType(MODAL_TYPES.ADD_CUSTOMER);
      return () => {
        dispatch(updateSelectedCfaDivisionDetails([]));
        dispatch(updateAllSelectedItem({}));
        dispatch(clearSelectedCfaWithDivisions());
        dispatch(clearShowDivisionIds());
        setModalType(MODAL_TYPES.ADD_CUSTOMER);
      };
    }, [])
  );

  useEffect(() => {
    if (modalType === MODAL_TYPES.CFA_DIVISION) {
      if (searchedKey?.length > 2) {
        fetchCFAsLoaction({
          workspaceId,
          searchKey: searchedKey,
          isNoCache: true,
        });
      } else {
        fetchCFAsLoaction({
          workspaceId,
          isNoCache: true,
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
      const showDivision = divisionData.some((item) => item.isDefault === true);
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
        (item) => item.userType !== null && item.userId !== userData.id
      );

      if (searchedKey?.length > 2) {
        const filteredData = notTheAdminData?.filter((teamMember) => {
          return (
            teamMember?.name
              ?.toLowerCase()
              ?.includes(searchedKey?.toLowerCase()) ||
            teamMember?.mobile?.includes(searchedKey) ||
            teamMember?.userType
              ?.toLowerCase()
              ?.includes(searchedKey?.toLowerCase())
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
      (createCustomersAPIResponse.data &&
        createCustomersAPIResponse?.data?.createdCustomers?.length) ||
      createCustomersAPIResponse?.data?.updatedCustomers?.length
    ) {
      const isNewUser =
        createCustomersAPIResponse?.data?.createdCustomers?.length;
      dispatch(
        showToast({
          canDisplay: true,
          message: isNewUser ? Strings.USER_CREATED : Strings.USER_UPDATED,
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

        if (loggedInUserType === 'sales') {
          //@ts-ignore
          ref.current?.dismiss();
          setModalType(MODAL_TYPES.ADD_CUSTOMER);
        } else {
          dispatch(updateAllSelectedItem({}));
          setModalType(MODAL_TYPES.TEAM_MEMBER);
        }

        dispatch(hideToast());
      }, 1000);
    } else if (
      createCustomersAPIResponse?.data?.errors ||
      createCustomersAPIResponse.isError
    ) {
      setLoading(false);
      dispatch(
        showToast({
          canDisplay: true,
          message:
            createCustomersAPIResponse.data?.errors?.[0]?.message ??
            createCustomersAPIResponse.data?.message ??
            Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'ERROR',
          type: ErrorVariants.DANGER,
        })
      );
      setTimeout(() => {
        dispatch(hideToast());
      }, 2000);
    }
  }, [createCustomersAPIResponse]);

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

      setTimeout(() => {
        setCfaDivisionData([]);
        SetSelectedTeamMemberData([]);
        //@ts-ignore
        ref.current?.dismiss();
        setModalType(MODAL_TYPES.ADD_CUSTOMER);
        dispatch(hideToast());
      }, 1000);
    } else if (
      assignTeamMemberResponse?.data?.errors ||
      assignTeamMemberResponse.isError
    ) {
      const errorMessage = assignTeamMemberResponse?.error?.data?.message
        ?.message?.length
        ? assignTeamMemberResponse?.error?.data?.message?.message?.join('\n')
        : assignTeamMemberResponse?.error?.data?.message ||
          Strings.SOMETHING_WENT_WRONG;
      dispatch(
        showToast({
          canDisplay: true,
          message: errorMessage,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
      setTimeout(() => {
        dispatch(hideToast());
      }, 2000);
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
    const customerDetails = {
      name: newCustomerInfo?.contactName,
      companyName: newCustomerInfo?.firmName,
      telephone: '091' + newCustomerInfo?.mobile,
      customerCode: newCustomerInfo?.customerCode,
    };

    const handleApiCall = (
      cfaData: { cfaCode: string; divisionCodes: { code: string }[] }[]
    ) => {
      const newCustomer = {
        senderWorkspaceId: workspaceId,
        phone: '091' + (newCustomerInfo?.mobile || ''),
        customerDetails: customerDetails,
        ...(cfaData.length > 0 ? { cfa: cfaData } : {}),
      };

      createCustomersAPI({
        sellerWorkspaceId: workspaceId,
        customers: [newCustomer],
      });
    };

    const newCfaData = selectedCfaDivisions.map((cfa) => ({
      cfaCode: cfa.fulfillmentLocationCode,
      divisionCodes: cfa.division
        .filter((division) => division.id !== '0' && division.code !== '')
        .map((division) => ({
          code: division.code,
        })),
    }));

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
    const newAssignedTeam = selectedTeamMemberData.map((member) => member?.id);
    const isNewUser =
      createCustomersAPIResponse?.data?.createdCustomers?.length;
    const inviteId =
      createCustomersAPIResponse?.data?.[
        isNewUser ? 'createdCustomers' : 'updatedCustomers'
      ]?.[0]?.inviteId;

    assignTeamMember({
      workspaceId: workspaceId,
      customerIds: [inviteId],
      teamMemberIds: newAssignedTeam,
    });
    setIsMemberAssignedCalled(true);
  };

  const onAssignMemberLeftPress = () => {
    //@ts-ignore
    ref?.current?.close();
    setTimeout(() => {
      SetSelectedTeamMemberData([]);
      setIsMemberAssignedCalled(false);
      setModalType(MODAL_TYPES.ADD_CUSTOMER);
    }, 100);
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
    createCustomersAPIResponse,
    hasDefaultDivision,
    isMemberAssignedCalled,
    onAssignMemberLeftPress,
  };
};
