import React, { useEffect, useState } from 'react';
import { ALL_ROUTES, Modal, Strings } from '@zonofi/shared';
import { InviteDetails } from './InviteDetails';
import { InviteSuccess } from './InviteSuccess';
import { InviteVerifyContact } from './InviteVerifyContact';
import {
  PrincipalInvite,
  getUserData,
  getWorkspaceId,
  useAcceptPrincipalInviteMutation,
  useAppSelector,
  useSendOTPMutation,
  dispatch,
  showToast,
  ErrorVariants,
  useMergeWorkspacesByGSTMutation,
} from '@zonofi/seller-rtk-store';

type ContactType = 'mobile' | 'email';

interface AcceptInviteModalProps {
  showAcceptInviteModal: boolean;
  onClose: () => void;
  selectedInvite: PrincipalInvite;
  fetchPrincipalInvites: any;
}

export const AcceptInviteModal: React.FC<AcceptInviteModalProps> = ({
  showAcceptInviteModal,
  onClose,
  selectedInvite,
  fetchPrincipalInvites,
}) => {
  const [connected, setConnected] = useState(false);
  const [verifyContact, setVerifyContact] = useState(false);
  const [contact, setContact] = useState<string>();
  const [contactType, setContactType] = useState<ContactType>();

  const [sendOTPMobile, sendOTPMobileResponse] = useSendOTPMutation();
  const [sendOTPEmail, sendOTPEmailResponse] = useSendOTPMutation();
  const [acceptPrincipalInvite, acceptPrincipalInviteResponse] =
    useAcceptPrincipalInviteMutation();
  const [mergeWorkspaces, mergeWorkspacesResponse] =
    useMergeWorkspacesByGSTMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);

  const onContactVerified = (verifiedContactType: ContactType) => {
    if (
      verifiedContactType === 'mobile' &&
      userData?.email !== selectedInvite?.customerDetails?.email
    ) {
      sendOTPEmail({
        authChannel: 'email',
        email: selectedInvite?.customerDetails?.email,
      });
    } else {
      mergeWorkspaces({
        email: userData?.email,
        inviteId: selectedInvite?.id,
        phone: userData?.mobile,
      });
    }
  };

  const onAcceptInvite = () => {
    if (userData?.mobile !== selectedInvite?.phone) {
      sendOTPMobile({
        authChannel: 'mobile',
        mobile: selectedInvite?.phone,
      });
    } else if (userData?.email !== selectedInvite?.customerDetails?.email) {
      sendOTPEmail({
        authChannel: 'email',
        email: selectedInvite?.customerDetails?.email,
      });
    } else {
      acceptPrincipalInvite({
        inviteId: selectedInvite?.id,
        workspaceId: workspaceId,
        phoneNumber: selectedInvite?.phone,
      });
    }
  };

  useEffect(() => {
    if (
      acceptPrincipalInviteResponse?.isSuccess &&
      acceptPrincipalInviteResponse?.data
    ) {
      if (acceptPrincipalInviteResponse?.data?.success) {
        setConnected(true);
      }
    }
  }, [acceptPrincipalInviteResponse]);

  useEffect(() => {
    if (sendOTPMobileResponse?.isSuccess && sendOTPMobileResponse?.data) {
      if (
        sendOTPMobileResponse?.data?.mobile?.message ===
        Strings.OTP_MAX_LIMIT_MSG
      ) {
        dispatch(
          showToast({
            canDisplay: true,
            message: sendOTPMobileResponse?.data?.mobile?.message,
            responseStatus: 'Error',
            type: ErrorVariants.WARNING,
          })
        );
      } else {
        setVerifyContact(true);
        setContact(selectedInvite?.phone);
        setContactType('mobile');
      }
    } else if ((sendOTPMobileResponse?.error as any)?.data?.message) {
      dispatch(
        showToast({
          canDisplay: true,
          message: (sendOTPMobileResponse?.error as any)?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [sendOTPMobileResponse]);

  useEffect(() => {
    if (sendOTPEmailResponse?.isSuccess && sendOTPEmailResponse?.data) {
      if (
        sendOTPEmailResponse?.data?.mobile?.message ===
        Strings.OTP_MAX_LIMIT_MSG
      ) {
        dispatch(
          showToast({
            canDisplay: true,
            message: sendOTPEmailResponse?.data?.mobile?.message,
            responseStatus: 'Error',
            type: ErrorVariants.WARNING,
          })
        );
      } else {
        setVerifyContact(true);
        setContact(selectedInvite?.customerDetails?.email);
        setContactType('email');
      }
    } else if ((sendOTPEmailResponse?.error as any)?.data?.message) {
      dispatch(
        showToast({
          canDisplay: true,
          message: (sendOTPEmailResponse?.error as any)?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [sendOTPEmailResponse]);

  useEffect(() => {
    if (mergeWorkspacesResponse?.isSuccess && mergeWorkspacesResponse?.data) {
      console.log('merged');
      acceptPrincipalInvite({
        inviteId: selectedInvite?.id,
        workspaceId: workspaceId,
      });
    }
  }, [mergeWorkspacesResponse]);

  return (
    <Modal
      open={showAcceptInviteModal}
      onClickClose={
        connected
          ? () => {
              fetchPrincipalInvites();
              onClose();
            }
          : () => onClose()
      }
      modalContent={
        connected ? (
          <InviteSuccess
            selectedInvite={selectedInvite}
            onClose={() => {
              fetchPrincipalInvites();
              onClose;
            }}
          />
        ) : verifyContact ? (
          <InviteVerifyContact
            contact={contact}
            contactType={contactType}
            onContactVerified={onContactVerified}
            isLoading={
              mergeWorkspacesResponse?.isLoading ||
              acceptPrincipalInviteResponse?.isLoading ||
              sendOTPMobileResponse?.isLoading ||
              sendOTPEmailResponse?.isLoading
            }
          />
        ) : (
          <InviteDetails
            selectedInvite={selectedInvite}
            onAcceptInvite={onAcceptInvite}
            isLoading={
              acceptPrincipalInviteResponse?.isLoading ||
              sendOTPMobileResponse?.isLoading ||
              sendOTPEmailResponse?.isLoading
            }
          />
        )
      }
      customModalStyle={{
        width: '30%',
        padding: 60,
      }}
      customModalCloseButtonStyle={{
        color: '#9295A5',
      }}
    />
  );
};
