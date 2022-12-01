import React, { useEffect, useState } from 'react';
import { Button, GradientView } from '@zonofi/seller-design-system';
import { OnboardingStackNavProps } from '../../../navigation';
import { ErrorVariants, Strings } from '@zonofi/shared';
import {
  PrincipalConnectionIntro,
  WorkspaceSuccessInfo,
} from '@zonofi/seller-onboarding-stack';
import {
  getPrincipalInvite,
  showToast,
  updateKycSummary,
  useAcceptPrincipalInviteMutation,
  useLazyGetKycSummaryQuery,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { useDispatch } from 'react-redux';

export const PrincipalInviteAcceptScreen: React.FC<
  OnboardingStackNavProps<'PrincipalInviteAcceptScreen'>
> = ({ navigation, route }) => {
  const invite = useAppSelector(getPrincipalInvite)[0];
  const [post, acceptResponse] = useAcceptPrincipalInviteMutation();
  const dispatch = useDispatch();
  const [fetchWorkspace, workspaceResponse] = useLazyGetWorkspaceQuery();
  const [fetchKycStatus, kycStatusResponse] = useLazyGetKycSummaryQuery();
  const [navigate, setNavigate] = useState(false);

  useEffect(() => {
    post({ inviteId: invite.id, workspaceId: invite.senderWorkspaceId });
  }, [invite]);

  useEffect(() => {
    if (navigate && acceptResponse.isSuccess && acceptResponse.data) {
      fetchWorkspace();
    }
    //@ts-ignore
    if (acceptResponse.isError && acceptResponse.error?.data?.message) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: acceptResponse.error.data.message,
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [acceptResponse]);

  useEffect(() => {
    if (workspaceResponse.isSuccess && workspaceResponse.data) {
      fetchKycStatus({ workspaceId: workspaceResponse.data[0].id });
    } else if (
      workspaceResponse.isError &&
      //@ts-ignore
      workspaceResponse.error?.data?.message
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: workspaceResponse.error.data.message,
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [workspaceResponse]);

  useEffect(() => {
    if (kycStatusResponse.isSuccess && kycStatusResponse.data) {
      dispatch(updateKycSummary(kycStatusResponse.data));
    } else if (
      kycStatusResponse.isError &&
      //@ts-ignore
      kycStatusResponse.error?.data?.message
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: kycStatusResponse.error.data.message,
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [kycStatusResponse]);

  return (
    <GradientView style={{ flex: 1, justifyContent: 'space-between' }}>
      <WorkspaceSuccessInfo />
      <PrincipalConnectionIntro />
      <Button
        variant="gradient"
        text={Strings.GO_TO_HOME}
        onPress={() => setNavigate(true)}
      />
    </GradientView>
  );
};
