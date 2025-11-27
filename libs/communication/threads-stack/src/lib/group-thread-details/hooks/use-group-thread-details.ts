import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { SelectedTabEnum, SHARED_SVGS } from '@zonofi/shared';

interface useGroupThreadDetailsProps {
  setSelectedTab: (tab: SelectedTabEnum) => void;
}

export const useGroupThreadDetails = ({
  setSelectedTab,
}: useGroupThreadDetailsProps) => {
  const channel = useAppSelector(getCurrentChannel);

  const bottomListItems = [
    {
      icon: SHARED_SVGS.Media,
      name: 'Media, Links & Docs',
      action: () => {
        setSelectedTab(SelectedTabEnum.MEDIA_LINKS_DOCS);
      },
    },
    // {
    //   icon: SHARED_SVGS.Star,
    //   name: 'Stared Messages',
    //   action: () => {
    //     setSelectedTab(SelectedTabEnum.STARED_MESSAGES);
    //   },
    // },
  ];

  return {
    bottomListItems,
    channelId: channel?.id || '',
    companyTeamMembers: channel?.companyTeamMembers || [],
    customers: channel?.customers || [],
    description: channel?.description,
    groupName: channel?.channelName || '',
    nonPlatformMembers: channel?.nonPlatformMembers || [],
    profilePic: channel?.profilePic,
    teamMembers: channel?.teamMembers || [],
  };
};
