import React, { useState } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { channelMediaConfig } from '../configs/channel-media-config';
import {
  SignedUrlResponse,
  useLazyGetSignedUrlListQuery,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { useCallback, useEffect, useMemo } from 'react';
import {
  CfaCustomersListOptions,
  colors,
  CustomPopUp,
  CustomSvg,
  SHARED_SVGS,
} from '@zonofi/shared';
import { MediaFile } from '../components/media-file';
import { Popover } from '@mui/material';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';

interface UseChannelMediaProps {
  channelId: string;
}
const imageExtensions = [
  'jpg',
  'jpeg',
  'png',
  'gif',
  'bmp',
  'tiff',
  'tif',
  'webp',
  'svg',
  'ico',
  'heic',
];
export const useChannelMedia = ({ channelId }: UseChannelMediaProps) => {
  const [getChannelMedia, getChannelMediaResponse] =
    useLazyGetSignedUrlListQuery();
  useEffect(() => {
    if (!channelId) return;
    getChannelMedia({
      id: channelId,
      destination: 'channels',
      path: 'channels',
    });
  }, [channelId]);
  const checkboxData = useMemo(() => {
    return {
      checkboxIcon: SVGS.DefaultCheck,
      handleCheckboxClick: () => {},
    };
  }, []);

  const handleDownload = async (fileUrl: string, fileName: string) => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error);
    }
  };

  const getChannelMediaData = useCallback((data: SignedUrlResponse[]) => {
    return data.map((media) => {
      const popupItemContentForChannel = [
        {
          text: 'View',
          icon: (
            <img
              src={SHARED_SVGS.blackEyeSvg}
              width={'16px'}
              height={'16px'}
              alt="move"
            />
          ),
          action: () => {},
        },
        {
          text: 'Download',
          icon: (
            <img
              src={SHARED_SVGS.DownloadOutlineIcon}
              width={'16px'}
              height={'16px'}
              alt="move"
            />
          ),
          action: () => {},
        },
      ];
      const options = popupItemContentForChannel.filter((item) => {
        if (!imageExtensions.includes(media.type)) {
          return item.text !== 'View';
        }
        return true;
      });
      options.forEach((option) => {
        if (option.text === 'Download') {
          option.action = () => handleDownload(media.file, media.filename);
        } else if (option.text === 'View') {
          option.action = () => window.open(media.file, '_blank');
        }
      });
      return {
        name: (
          <MediaFile
            file={media.file}
            fileName={media.filename}
            fileType={imageExtensions.includes(media.type) ? 'image' : 'file'}
            isChecked={false}
            onClickCheckbox={() => {}}
          />
        ),
        uploadedBy: {
          companyName: media.userName,
          name: media.userType,
        },
        action: (
          <CfaCustomersListOptions alignment="flex-end" options={options} />
        ),
      };
    });
  }, []);
  const columnData = getChannelMediaData(getChannelMediaResponse?.data || []);
  const columns = useReactTableCell(
    channelMediaConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  return {
    columns,
    columnData,
  };
};
