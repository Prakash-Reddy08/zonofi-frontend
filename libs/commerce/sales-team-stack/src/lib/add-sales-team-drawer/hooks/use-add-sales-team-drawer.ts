import React, { useEffect, useState } from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  SalesTeamDetailsList,
  TeamMemberDataValidationType,
  ValidationResult,
} from '../interface';
import {
  dispatch,
  getCurrentChannelId,
  getNonPlatformTeamMemberData,
  getWorkspaceId,
  MultiToastType,
  Roles,
  updateActionToastData,
  updateNonPlatformTeamMemberData,
  useAddChannelMemberNonPlatformMutation,
  useAppSelector,
  useLazyGetRolesAndPermissionsQuery,
  useUpdateTeamMemberInviteMutation,
  useUpdateGroupMembersMutation,
  showToast,
} from '@zonofi/seller-rtk-store';
import { appendCountryCode, getPhoneMaxLength } from '@zonofi/common';
import { useGetChannelDetails } from '@zonofi/chats-common';

const validationResultInitialState: ValidationResult = {
  error: false,
  message: '',
};
const ValidationTeamMemberVAlidationInitialState: TeamMemberDataValidationType =
  {
    name: validationResultInitialState,
    mobile: validationResultInitialState,
    email: validationResultInitialState,
    code: validationResultInitialState,
    role: validationResultInitialState,
    type: validationResultInitialState,
  };

export const useAddSalesTeamDrawer = (
  setOpen,
  addSalesTeamDetails: SalesTeamDetailsList,
  setAddSalesTeamDetails: (addSalesTeamDetails: SalesTeamDetailsList) => void,
  action: string
) => {
  const [teamMemberDataValidation, setTeamMemberDataValidation] =
    useState<TeamMemberDataValidationType>(
      ValidationTeamMemberVAlidationInitialState
    );
  const [rolesList, setRolesList] = useState<Roles[]>([]);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchRole, fetchRoleResponse] = useLazyGetRolesAndPermissionsQuery();

  const [createTeamMember, createTeamMemberResponse] =
    useUpdateTeamMemberInviteMutation();

  const digitMaxCount = getPhoneMaxLength();

  useEffect(() => {
    fetchRole({ isSeller: true });
  }, []);

  useEffect(() => {
    if (fetchRoleResponse?.isSuccess) {
      setRolesList(fetchRoleResponse?.data?.roles ?? []);
    }
  }, [fetchRoleResponse]);

  const validationRules: Record<string, (value, state) => ValidationResult> = {
    name: (val) => ({
      error: val.length === 0,
      message: 'Member Name Required',
    }),
    mobile: (val) => ({
      error: val.length < digitMaxCount,
      message: 'Invalid Phone Number',
    }),
    email: (val) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return {
        error: val.length > 0 && !emailRegex.test(val),
        message: 'Invalid Email',
      };
    },

    code: (val) => ({
      error: val.length === 0,
      message: 'Member Code Required',
    }),
    role: (val) => ({
      error: val.length === 0,
      message: 'Member Code Required',
    }),
    ...(action === 'comms'
      ? {
          type: (val) => ({
            error: val.length === 0,
            message: 'Type Required',
          }),
        }
      : {}),
  };

  const handleCreateTeamMember = () => {
    const findRoleId = rolesList?.find(
      (eachRole) => eachRole?.title === addSalesTeamDetails?.role
    );
    createTeamMember({
      workspaceId: workspaceId,
      userType:
        action === 'comms' && addSalesTeamDetails?.type !== 'Sales'
          ? addSalesTeamDetails?.type === 'Member'
            ? 'M'
            : 'CFA'
          : 'Sales',
      phone: appendCountryCode(addSalesTeamDetails?.mobile),
      ...(addSalesTeamDetails?.email
        ? { email: addSalesTeamDetails?.email }
        : {}),

      teamMemberDetails: {
        employeeName: addSalesTeamDetails?.name,
        employeeCode: addSalesTeamDetails?.code,
      },
      ...(findRoleId && { roleIds: [findRoleId?.id] }),
    });
  };
  const updateTeamMemberDataValidation = () => {
    setTeamMemberDataValidation(ValidationTeamMemberVAlidationInitialState);
  };

  const submitForm = () => {
    let hasErrors = false;
    const newValidationState: TeamMemberDataValidationType = {
      ...teamMemberDataValidation,
    };

    Object.keys(addSalesTeamDetails).forEach((key) => {
      if (validationRules[key]) {
        const value = addSalesTeamDetails[key as keyof SalesTeamDetailsList];
        const validationResult = validationRules[key](
          value,
          teamMemberDataValidation
        );
        newValidationState[key as keyof TeamMemberDataValidationType] =
          validationResult;
        if (validationResult.error) {
          hasErrors = true;
        }
      }
    });

    setTeamMemberDataValidation(newValidationState);
    console.log('hasErrors: ', hasErrors);

    if (!hasErrors) {
      handleCreateTeamMember();
    }
  };

  const nonPlatformTeamMemberData = useAppSelector(
    getNonPlatformTeamMemberData
  );

  console.log(validationRules, 'return the validationResult');

  const [updateGroupMembersAPI, updateGroupMembersAPIResponse] =
    useUpdateGroupMembersMutation();
  const currentChannelId = useAppSelector(getCurrentChannelId);
  const { getChannelDetails } = useGetChannelDetails({});

  React.useEffect(() => {
    if (updateGroupMembersAPIResponse?.isSuccess) {
      dispatch(
        showToast({
          message: 'Team member added to group successfully!',
        })
      );
      dispatch(
        updateNonPlatformTeamMemberData({
          id: '',
          displayName: '',
          phoneNumber: '',
        })
      );
      getChannelDetails(currentChannelId);
    }
  }, [updateGroupMembersAPIResponse]);

  useEffect(() => {
    if (createTeamMemberResponse?.isSuccess) {
      if (currentChannelId) {
        updateGroupMembersAPI({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            channelId: currentChannelId,
            workspaceId: workspaceId,
            groupMembers: {
              updateMembers: [
                {
                  teamMemberId: createTeamMemberResponse?.data?.teamMember?.id,
                  id: nonPlatformTeamMemberData?.id || '',
                },
              ],
            },
          },
        });
      }
    } else if (createTeamMemberResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Creation Failed',
          description:
            'There was an issue creating the sales team member. Please try again.',
          type: MultiToastType.ERROR,
        })
      );
    }
    setOpen(false);
  }, [createTeamMemberResponse]);

  const updateSalesTeamDetails = (name: string, value: string) => {
    const validationResult = validationRules[name]?.(
      value,
      teamMemberDataValidation
    ) || {
      error: false,
      message: '',
    };
    setTeamMemberDataValidation((prev) => ({
      ...prev,
      [name]: validationResult,
    }));

    setAddSalesTeamDetails({ ...addSalesTeamDetails, [name]: value });
  };

  const teamMemberOptions = [
    {
      icon: SHARED_SVGS.AdminIcon,
      label: 'Admin',
      subValue:
        'Has complete access to all features on the platform, including the ability to create, view, update, and delete anything.',
      value: 'Admin',
    },
    {
      icon: SHARED_SVGS.MemberIcon,
      label: 'Member',
      subValue:
        'Can view all features on the platform but cannot create, update, or delete anything.',
      value: 'Member',
    },
    {
      icon: SHARED_SVGS.OrderManagerIcon,
      label: 'Order Manager',
      subValue:
        'Can create customers, manage orders, adjust quantities and prices, approve orders, and has view-only access to the rest of the platform.',
      value: 'Order Manager',
    },
    {
      icon: SHARED_SVGS.OrderOperatorIcon,
      label: 'Order Operator',
      subValue:
        'Can create customers and orders, adjust order quantities, and has view-only access to everything else.',
      value: 'Order Operator',
    },
    {
      icon: SHARED_SVGS.CatalogueManagerIcon,
      label: 'Catalogue Manager',
      subValue:
        'Can create, update, and delete price lists. Has view-only access to all other features.',
      value: 'Catalogue Manager',
    },
    {
      icon: SHARED_SVGS.FinanceManagerIcon,
      label: 'Finance Manager',
      subValue:
        'Can manage QR codes and confirm payments, with view-only access to all other features.',
      value: 'Finance Manager',
    },
    {
      icon: SHARED_SVGS.CRMUserIcon,
      label: 'CRM User',
      subValue:
        'Can create customers and has view-only access to the rest of the platform.',
      value: 'CRM User',
    },
  ];

  const teamMemberType = [
    {
      label: 'CFA',
      value: 'CFA',
    },
    {
      label: 'Member',
      value: 'Member',
    },
    {
      label: 'Sales',
      value: 'Sales',
    },
  ];

  return {
    teamMemberOptions,
    addSalesTeamDetails,
    updateSalesTeamDetails,
    teamMemberDataValidation,
    submitForm,
    updateTeamMemberDataValidation,
    digitMaxCount,
    teamMemberType,
  };
};
