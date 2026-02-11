import { SHARED_SVGS } from '@zonofi/shared';
import {
  CampaignDetails,
  finService,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { useState } from 'react';
import {
  PublishStatus,
  useAppSelector,
  getUserData,
  getWorkspaceId,
  getToken,
  getRefreshToken,
} from '@zonofi/seller-rtk-store';
import { useLocation, useSearchParams } from 'react-router-dom';
import { getConfigValue } from '@zonofi/common';

interface HeaderProps {
  onPublish: () => void;
  isPublished: boolean;
  customerCount?: number;
  onEdit: () => void;
  onDelete: () => void;
  isAllowDelete: boolean;
  data?: CampaignDetails;
}

export const useHeader = (props: HeaderProps) => {
  const { onPublish, isPublished, onEdit, onDelete, isAllowDelete, data } =
    props;
  const [openAction, setOpenAction] = useState(false);
  const getColor = (status: any) => {
    if (status === PublishStatus.NOT_PUBLISHED) {
      return {
        bgColor: '#fdf3ec',
        fontColor: '#F08943',
      };
    } else if (status === 'Active') {
      return {
        bgColor: '#F4ECFF',
        fontColor: '#8C3CFF',
      };
    } else if (status === 'Scheduled') {
      return {
        bgColor: '#E6F0FF',
        fontColor: '#0067FF',
      };
    } else if (status === 'Expired') {
      return {
        bgColor: '#FCEBE7',
        fontColor: '#BC2E0A',
      };
    } else {
      return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
    }
  };
  const location = useLocation();
  const campaignId = location?.pathname?.split('/')?.at(-1) || '';
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
  const [searchParams] = useSearchParams();
  const journeyId = searchParams.get('journeyId');

  const getBaseUrl = () => {
    return getConfigValue('BUYER_APP');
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
      {
        text: 'Modify',
        onClick: () => {
          if (journeyId) {
            const path = `https://botbuilder${
              getConfigValue('APP_ENV') === 'PROD' ? '' : '-qa'
            }.zotok.ai/typebots/${data?.botDetails?.id}/edit?token=${token}&refreshToken=${refreshToken}&workspaceId=${workspaceId}&library=true&title=${data?.campaignName}&journeyId=${journeyId}&details=true`;
            window.location.href = path;
          } else {
            onEdit();
          }
        },
        icon: SHARED_SVGS.EditIcon,
      },
      {
        text: isPublished ? 'Resend' : 'Publish',
        onClick: () => {
          finService.trackEvent('campaign-publish', {
            user_id: userData?.id,
            email: userData?.email,
            name: userData?.firstName + '' + userData?.lastName,
            sellerWorkspaceId: workspaceId,
          });
          onPublish();
        },
        icon: isPublished ? SHARED_SVGS.ResendIcon : SHARED_SVGS.RightBlack,
      },
      {
        text: 'Share',
        onClick: () => {
          shareUrl(campaignId);
        },
        icon: SHARED_SVGS.ShareIcon,
      },
      ...(isAllowDelete
        ? [
            {
              text: 'Delete',
              onClick: () => {
                onDelete();
              },
              icon: SHARED_SVGS.TrashIcon,
            },
          ]
        : []),
    ],
  };

  return {
    openAction,
    actionButtonOptions,
    setOpenAction,
    getColor,
  };
};
