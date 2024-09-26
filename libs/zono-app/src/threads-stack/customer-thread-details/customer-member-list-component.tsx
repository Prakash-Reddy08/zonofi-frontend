import React, { useState } from 'react';
import {
  ErrorVariants,
  dispatch,
  showToast,
} from '@zonofi/seller-rtk-store';
import Clipboard from '@react-native-clipboard/clipboard';
import { createCustomerMemberList } from '../get-member-customer';
import { generateCustomerMemeberDetails } from '../get-all-customer-member-details';
import { ThreadDetailSection } from '../thread-detail-section';
import { Strings } from '../../constants';
import { isEmpty } from 'lodash';
import { getConfigValue } from '@zonofi/common';
import { useChannelDetails } from '../useChannelDetails';

export const CustomerMmeberListComponent: React.FC = () => {
  const { channel, workSpaceId } = useChannelDetails();

  const [showAll, setShowAll] = useState(false);

  const {
    id: channelId,
    sellerWorkspaceId: sId,
    isActive,
    type,
    ownerId,
    customerId,
    customerName,
    channelName,
    customers = [],
    teamMembers = [],
    companyTeamMembers = [],
    channelRole,
  } = channel || {};

  const handlePress = () => {};

  const customerList = !isEmpty(customers)
    ? createCustomerMemberList(
        customers,
        'name',
        'name',
        'companyName',
        handlePress,
        'customer'
      )
    : [];

  const customerTeamList = !isEmpty(customers)
    ? customers.flatMap((customer) => {
        const teamWithCompanyName = customer?.team
          ? customer.team.map((teamMember) => ({
              ...teamMember,
              companyName: customer.companyName,
            }))
          : [];
        return createCustomerMemberList(
          teamWithCompanyName,
          'employeeName',
          'employeeName',
          'companyName',
          handlePress,
          'customer',
          'role'
        );
      })
    : [];

  const teamMemberList = !isEmpty(teamMembers)
    ? createCustomerMemberList(
        teamMembers,
        'employeeName',
        'employeeName',
        'role',
        handlePress,
        'teamMember'
      )
    : [];

  const companyTeamMembersList = !isEmpty(companyTeamMembers)
    ? createCustomerMemberList(
        companyTeamMembers,
        'employeeName',
        'employeeName',
        'companyName',
        handlePress,
        'teamMember'
      )
    : [];

  const onAddMembers = () => {};
  const onInviteMembers = () => {
    Clipboard.setString(
      `${getConfigValue(
        'API_ENDPOINT'
      )}channels/invite?channelId=${channelId}&principalWorkspaceId=${workSpaceId}`
    );
    dispatch(
      showToast({
        message: 'Copied',
        type: ErrorVariants.SUCCESS,
        canDisplay: true,
        responseStatus: 'Success',
      })
    );
  };

  const AllCustomerMemberList = generateCustomerMemeberDetails({
    channelRole: channelRole ?? '',
    onAddMembers,
    customerList,
    customerTeamList,
    teamMemberList,
    companyTeamMembersList,
    onInviteMembers,
  });

  return (
    <>
      {!isEmpty(AllCustomerMemberList) && (
        <ThreadDetailSection
          items={AllCustomerMemberList}
          showAll={showAll}
          onShowAllToggle={() => setShowAll((prevShowAll) => !prevShowAll)}
          showRemainingText={Strings.MEMBERS2}
        />
      )}
    </>
  );
};
