import React, { useEffect, useState } from 'react';
import {
  getCurrentChannel,
  getGuestDetails,
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
  useUpdateGroupMembersMutation,
} from '@zonofi/seller-rtk-store';
import { toast } from 'react-toastify';

export const useGroupGuestModal = ({
  setUpdateGuestModal,
  setGroupCreationToast,
  setOpenAddMembersDrawer,
}) => {
  const [getCustomerDetails, getCustomerDetailsResponse] =
    useLazySearchCustomerQuery();
  const [updateGroupMembersReq, updateGroupMemberResponse] =
    useUpdateGroupMembersMutation();
  const updatedGroupGuest = useAppSelector(getGuestDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const [existingCustomerDetails, setExistingCustomerDetails] = useState<{
    companyName: string;
    code: string;
    mobileNo: string;
    name: string;
    guestMobile: string;
  }>({
    companyName: '',
    code: '',
    mobileNo: '',
    name: '',
    guestMobile: '',
  });

  const [guestName, setGuestName] = useState<string>('');
  useEffect(() => {
    getCustomerDetails({
      workspaceId: workspaceId,
      inviteId: updatedGroupGuest?.inviteId?.toString(),
      includeInactive: true,
      includeCFA: true,
      includeAttributes: true,
    });
    setGuestName(updatedGroupGuest?.name);
  }, []);

  useEffect(() => {
    if (updateGroupMemberResponse?.isSuccess) {
      setGroupCreationToast?.({
        display: true,
        message: 'Customer updated and added to group',
      });
      setOpenAddMembersDrawer({
        open: false,
        type: 'new',
      });
      setUpdateGuestModal(false);
    }
  }, [updateGroupMemberResponse]);

  useEffect(() => {
    if (getCustomerDetailsResponse?.isSuccess) {
      const customerDetails = getCustomerDetailsResponse?.data;
      setExistingCustomerDetails((prev) => ({
        companyName: customerDetails?.companyName,
        code: customerDetails?.distributorCode,
        mobileNo: customerDetails?.invite?.phone,
        name: customerDetails?.name,
        guestMobile: updatedGroupGuest?.mobile,
      }));
      setGuestName(customerDetails?.name);
    }
  }, [getCustomerDetailsResponse]);

  const updateGuestAction = () => {
    updateGroupMembersReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        channelId: channel?.id,
        groupMembers: {
          inviteDetailsUpdate: [
            {
              customerId: updatedGroupGuest?.inviteId,
              id: updatedGroupGuest?.id,
              mobile: updatedGroupGuest?.mobile,
              displayName: guestName,
            },
          ],
        },
      },
    });
  };

  return {
    existingCustomerDetails,
    guestName,
    setGuestName,
    updateGuestAction,
  };
};
