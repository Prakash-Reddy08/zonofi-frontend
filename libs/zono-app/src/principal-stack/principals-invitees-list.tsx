import { FlashList } from '@shopify/flash-list/src';
import {
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerSummaryQuery,
  useLazyGetPrincipalInviteQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import _ from 'lodash';
import {
  InviteModalDetails,
  PrincipalListItemType,
  PrincipalsModalListDetails,
} from '../types';
import { PrincipalInviteesListItem } from './principal-invitees-list-item';
import { Strings } from '../constants';

interface PrincipalsInviteesListProps {
  navigation: any;
  onPressInvite: (details: InviteModalDetails) => void;
}

export const PrincipalsInviteesList: React.FC<PrincipalsInviteesListProps> = ({
  navigation,
  onPressInvite,
}) => {
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCustomerSummary, customerSummaryResponse] =
    useLazyGetCustomerSummaryQuery();

  const [fetchPrincipalInvites, principalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();

  React.useEffect(() => {
    if (workspaceId) {
      fetchCustomerSummary({
        customerWorkspaceId: workspaceId,
        principalWorkspaceId:
          selectedPrincipalAccount?.principalWorkspaceId ?? '',
      });
      fetchPrincipalInvites();
    }
  }, [workspaceId]);

  const data = principalInvitesResponse?.data;

  const parsedWorkspacesData: PrincipalsModalListDetails[] =
    linkedWorkSpaces?.map((val) => {
      return {
        id: val?.id,
        profilePic: val?.profilePic,
        spaceName: val?.spaceName,
        principalWorkspaceId: val?.principalWorkspaceId,
        workspaceId: val?.clientWorkspaceId,
        inviteId: val?.inviteId,
        type: PrincipalListItemType.WORKSPACES,
      };
    });

  const parsedInvitesData: PrincipalsModalListDetails[] =
    principalInvitesResponse?.isSuccess
      ? !_.isEmpty(data) && !_.isNil(data)
        ? data?.map((val) => {
            return {
              id: val?.id,
              profilePic: val?.senderWorkspace?.profilePic,
              spaceName: val?.senderWorkspace?.spaceName,
              customerDetails: val?.customerDetails,
              inviteId: val?.customerDetails?.inviteId,
              mobileNumber: val?.phone,
              numberVerified: !val?.isConflict,
              type: PrincipalListItemType.INVITES,
            };
          })
        : []
      : [];

  const principals: (string | PrincipalsModalListDetails)[] = _.isEmpty(
    parsedInvitesData
  )
    ? !_.isNil(parsedWorkspacesData)
      ? [Strings.CONNECTED_PRINCIPALS, ...parsedWorkspacesData]
      : []
    : !_.isNil(parsedWorkspacesData)
    ? [
        Strings.CONNECTED_PRINCIPALS,
        ...parsedWorkspacesData,
        Strings.INVITES,
        ...parsedInvitesData,
      ]
    : [Strings.INVITES, ...parsedInvitesData];

  const stickyHeaderIndices = principals
    .map((item, index) => {
      if (typeof item === 'string') {
        return index;
      } else {
        return null;
      }
    })
    .filter((item) => item !== null) as number[];

  return (
    <FlashList
      data={principals}
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <PrincipalInviteesListItem
          customerSummaryData={customerSummaryResponse?.data}
          customerSummaryResponseSuccess={customerSummaryResponse?.isSuccess}
          index={index}
          item={item}
          navigation={navigation}
          onPressInvite={onPressInvite}
          selectedPrincipalAccount={selectedPrincipalAccount}
        />
      )}
      stickyHeaderIndices={stickyHeaderIndices}
      getItemType={(item) => {
        // To achieve better performance, specify the type based on the item
        return typeof item === 'string' ? 'sectionHeader' : 'row';
      }}
      estimatedItemSize={100}
    />
  );
};
