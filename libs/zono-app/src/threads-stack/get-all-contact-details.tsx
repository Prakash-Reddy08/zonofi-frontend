import { Avatar } from '../common';
import { Strings } from '../constants';
import { colors } from '../styles';
import { AdminType } from '../types';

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
  teamMemberObj: ContactDetail[];
  showAll?: boolean;
}

export const generateContactDetails = ({
  channelRole,
  onAddMembers,
  customerObj,
  teamMemberObj,
  showAll = false,
}: GenerateContactDetailsProps) => {
  let contactDetails = [];

  if (channelRole === AdminType.ADMIN || channelRole === AdminType.CUSTOMERADMIN) {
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
      // {
      //   leftIcon: (
      //     <Avatar
      //       size={42}
      //       styles={{
      //         marginHorizontal: 0,
      //         backgroundColor: colors['lightTheme'].cloudedPearl,
      //       }}
      //       icon="link"
      //     />
      //   ),
      //   descText: Strings.INVITE_MEMBERS_VIA_LINK,
      //   subDescText: Strings.CLICK_TO_COPY_THE_LINK,
      //   showRightIcon: false,
      //   onPress: onInviteMembers,
      // },
      ...customerObj,
      ...(showAll ? teamMemberObj : teamMemberObj.slice(0, 5)),
    ];
  } else {
    contactDetails = [
      ...customerObj,
      ...(showAll ? teamMemberObj : teamMemberObj.slice(0, 5)),
    ];
  }

  return contactDetails;
};
