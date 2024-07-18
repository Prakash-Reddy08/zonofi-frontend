import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { Avatar } from '../common';
import { Strings } from '../constants';
import { colors } from '../styles';
import { AdminType, InviteUserType } from '../types';

interface ContactDetail {
  leftIcon: React.ReactNode;
  textColor?: string;
  descText: string;
  subDescText?: string;
  showRightIcon: boolean;
  onPress: () => void;
}

interface GenerateContactDetailsProps {
  channelRole: string;
  onAddMembers: () => void;
  customerObj: ContactDetail[];
  customerTeamObj: ContactDetail[];
  teamMemberObj: ContactDetail[];
  companyTeamMembersObj: ContactDetail[];
  onInviteMembers: () => void;
}

export const generateContactDetails = ({
  channelRole,
  onAddMembers,
  customerObj,
  customerTeamObj,
  teamMemberObj,
  companyTeamMembersObj,
  onInviteMembers,
}: GenerateContactDetailsProps) => {
  let contactDetails = [];

  const loggedInUserType = useGetLoggedInUserType();
  const isPrincipalOrIsCfa =
    loggedInUserType === InviteUserType.PRINCIPAL ||
    loggedInUserType === InviteUserType.CFA_LOWER;
  if (
    isPrincipalOrIsCfa ||
    channelRole === AdminType.ADMIN ||
    channelRole === AdminType.CUSTOMERADMIN
  ) {
    contactDetails = [
      {
        leftIcon: (
          <Avatar
            size={42}
            styles={{
              marginHorizontal: 0,
              backgroundColor: colors['lightTheme'].cerulean,
            }}
            icon="plus"
            iconColor={colors['lightTheme'].textFour}
          />
        ),
        textColor: colors['lightTheme'].textFour,
        descText: Strings.ADD_MEMBERS,
        showRightIcon: false,
        onPress: onAddMembers,
      },
      {
        leftIcon: (
          <Avatar
            size={42}
            styles={{
              marginHorizontal: 0,
              backgroundColor: colors['lightTheme'].cloudedPearl,
            }}
            icon="link"
          />
        ),
        descText: Strings.INVITE_MEMBERS_VIA_LINK,
        subDescText: Strings.CLICK_TO_COPY_THE_LINK,
        showRightIcon: false,
        onPress: onInviteMembers,
      },
      ...customerObj,
      ...customerTeamObj,
      ...teamMemberObj,
      ...companyTeamMembersObj,
    ];
  } else {
    contactDetails = [
      ...customerObj,
      ...customerTeamObj,
      ...teamMemberObj,
      ...companyTeamMembersObj,
    ];
  }

  return contactDetails;
};
