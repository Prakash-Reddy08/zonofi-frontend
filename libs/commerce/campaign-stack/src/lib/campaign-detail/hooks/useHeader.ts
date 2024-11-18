import { SHARED_SVGS } from '@zonofi/shared';
import { useState } from 'react';
import { PublishStatus } from '@zonofi/seller-rtk-store';

interface HeaderProps {
  onPublish: () => void;
  isPublished: boolean;
}

export const useHeader = (props: HeaderProps) => {
  const { onPublish, isPublished } = props;
  const [openAction, setOpenAction] = useState(false);
  const getColor = (status: PublishStatus) => {
    if (status === PublishStatus.NOT_PUBLISHED) {
      return {
        bgColor: '#fdf3ec',
        fontColor: '#F08943',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };
  const actionButtonOptions = {
    options: [
      {
        text: isPublished ? 'Resend' : 'Publish',
        onClick: onPublish,
        icon: SHARED_SVGS.ResendIcon,
      },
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
        onClick: () => {},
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
