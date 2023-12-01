import { FlashList } from '@shopify/flash-list/src';
import {
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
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

  const [fetchPrincipalInvites, principalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();

  React.useEffect(() => {
    if (workspaceId) {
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
        customerCode: val?.customerCode,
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

  return (
    <FlashList
      data={principals}
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <PrincipalInviteesListItem
          index={index}
          item={item}
          navigation={navigation}
          onPressInvite={onPressInvite}
          selectedPrincipalAccount={selectedPrincipalAccount}
          isLast={index === principals?.length - 1}
        />
      )}
      getItemType={(item) => {
        // To achieve better performance, specify the type based on the item
        return typeof item === 'string' ? 'sectionHeader' : 'row';
      }}
      estimatedItemSize={100}
    />
  );
};
