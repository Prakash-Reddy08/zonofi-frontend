import { LoggedInUserType, TrackEventType } from '@zonofi/seller-rtk-store';
import { Avatar } from '../common';
import { Strings } from '../constants';
import { colors } from '../styles';
import { AdminType, InviteUserType } from '../types';

interface CustomerMemeberDetail {
  leftIcon: React.ReactNode;
  textColor?: string;
  descText: string;
  subDescText?: string;
  showRightIcon: boolean;
  onPress: () => void;
}

interface GenerateCustomerMemeberDetailsProps {
  channelRole: string;
  onAddMembers: () => void;
  customerList: CustomerMemeberDetail[];
  customerTeamList: CustomerMemeberDetail[];
  teamMemberList: CustomerMemeberDetail[];
  companyTeamMembersList: CustomerMemeberDetail[];
  onInviteMembers: () => void;
  loggedInUserType: LoggedInUserType;
}

export const generateCustomerMemeberDetails = ({
  channelRole,
  onAddMembers,
  customerList,
  customerTeamList,
  teamMemberList,
  companyTeamMembersList,
  onInviteMembers,
  loggedInUserType,
}: GenerateCustomerMemeberDetailsProps) => {
  let contactDetails = [];

  const isPrincipalOrIsCfa =
    loggedInUserType === InviteUserType.PRINCIPAL ||
    loggedInUserType === InviteUserType.CFA_LOWER;

  const roleAdmin =
    channelRole === AdminType.ADMIN || channelRole === AdminType.CUSTOMERADMIN;

  if (isPrincipalOrIsCfa || roleAdmin) {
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
            iconColor={colors['lightTheme'].brandiesBlue}
          />
        ),
        textColor: colors['lightTheme'].brandiesBlue,
        descText: Strings.ADD_MEMBERS,
        showRightIcon: false,
        onPress: onAddMembers,
        evenType: TrackEventType.CLICKS_ADD_MEMBER,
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
      ...customerList,
      ...customerTeamList,
      ...teamMemberList,
      ...companyTeamMembersList,
    ];
  } else {
    contactDetails = [
      ...customerList,
      ...customerTeamList,
      ...teamMemberList,
      ...companyTeamMembersList,
    ];
  }

  return contactDetails;
};
