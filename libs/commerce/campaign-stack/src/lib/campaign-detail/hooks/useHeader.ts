import { SHARED_SVGS } from '@zonofi/shared';
import { useState } from 'react';
import {
  PublishStatus,
  useAppSelector,
  getUserData,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { getConfigValue } from '@zonofi/common';

interface HeaderProps {
  onPublish: () => void;
  isPublished: boolean;
  customerCount?: number;
}

export const useHeader = (props: HeaderProps) => {
  const { onPublish, isPublished, customerCount } = props;
  const [openAction, setOpenAction] = useState(false);
  const [params] = useSearchParams();
  const getColor = (status: PublishStatus) => {
    if (status === PublishStatus.NOT_PUBLISHED) {
      return {
        bgColor: '#fdf3ec',
        fontColor: '#F08943',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };
  const campaignId = params?.get('id') || '';
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);

  const getBaseUrl = () => {
    if (getConfigValue('APP_ENV') === 'PROD') {
      return 'https://mobile.zotok.ai';
    } else {
      return 'https://mobile-qa.zotok.ai';
    }
  };

  const shareUrl = (campaignId: string) => {
    const baseUrl = getBaseUrl();
    const shareUrl = encodeURIComponent(
      `${baseUrl}/campaign/lp/${campaignId}?auto-redirect=wa`
    );
    if (navigator.share) {
      navigator
        .share({
          url: `${baseUrl}/campaign/lp/${campaignId}?auto-redirect=wa`,
          title: 'Sharing Cool things',
          text: 'Check out my really cool website.',
        })
        .then(() => console.log('Shared successfully!'))
        .catch((error) => console.error('Sharing failed:', error));
    } else {
      const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
      window.open(
        facebookShareUrl,
        '_blank',
        'width=600,height=400,noopener=yes,noreferrer=yes'
      );
    }
  };

  const isUserPermittedToPublishCampaign = useGetIsUserPermitted([
    'campaign_publish',
  ]);

  const actionButtonOptions = {
    options: [
      ...(isUserPermittedToPublishCampaign && customerCount && customerCount > 0
        ? [
            {
              text: isPublished ? 'Resend' : 'Publish',
              onClick: () => {
                // finService.trackEvent('campaign-publish', {
                //   user_id: userData?.id,
                //   email: userData?.email,
                //   name: userData?.firstName + ' ' + userData?.lastName,
                //   sellerWorkspaceId: workspaceId,
                // });
                onPublish();
              },
              icon: isPublished
                ? SHARED_SVGS.ResendIcon
                : SHARED_SVGS.RightBlack,
            },
          ]
        : []),
      // {
      //   text: 'Edit',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.EditPencilIcon,
      // },
      // {
      //   text: 'Copy Embedded Code',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.Copy,
      // },
      // {
      //   text: 'Boost Campaign',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.ClickIcon,
      // },
      {
        text: 'Share',
        onClick: () => {
          shareUrl(campaignId);
        },
        icon: SHARED_SVGS.ShareIcon,
      },
      // {
      //   text: 'Clone',
      //   onClick: () => {},
      //   icon: SHARED_SVGS.CloneIcon,
      // },
    ],
  };

  return {
    openAction,
    actionButtonOptions,
    setOpenAction,
    getColor,
  };
};
