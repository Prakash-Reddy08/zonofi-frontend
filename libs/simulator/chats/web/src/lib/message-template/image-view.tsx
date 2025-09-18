import React from 'react';
import {
  ImageViewProps,
  isDocumentRequest,
  useHandleMediaDownload,
} from '@zonofi/simulator-chats-common';
import { theme } from '@zonofi/simulator-common';
import { useFileDownloader } from '../helpers';
import { ActivityIndicator } from 'react-native';
// import { SHARED_SVGS } from '@zonofi/shared';
import {
  dispatch,
  MultiToastType,
  updateActionToastData,
} from '@zonofi/simulator-store';
import { v4 as uuidv4 } from 'uuid';

export const ImageView: React.FC<ImageViewProps> = ({
  link = '',
  filename = '',
  templateName,
  caption,
  generateLinkParams,
}) => {
  const { downloadFile, loading } = useFileDownloader();
  const onSuccess = (url: string, action: 'open' | 'download') => {
    if (action === 'open') {
      window.open(url, '_blank');
    }
    if (action === 'download') {
      downloadFile(url, filename || uuidv4());
    }
  };

  const onError = () =>
    dispatch(
      updateActionToastData({
        visibility: true,
        title: 'Error downloading media',
        description:
          'Unable to download media at the moment, please try after sometime',
        type: MultiToastType.ERROR,
      })
    );

  const { getMedia, isLoading } = useHandleMediaDownload({
    onSuccess,
    onError,
  });

  const onMediaLink = async (action: 'open' | 'download') => {
    await getMedia(generateLinkParams, action, link);
  };

  return (
    <div className="image-wrapper">
      <img
        className="template-image"
        src={link}
        alt={filename || templateName}
        onClick={() => onMediaLink('open')}
      />
      <div className="image-caption">{caption || ''}</div>
      {isDocumentRequest(generateLinkParams) && (
        <button
          className="download-button"
          onClick={(e) => {
            e.stopPropagation();
            onMediaLink('download');
          }}
        >
          {isLoading || loading ? (
            <ActivityIndicator size={20} color={theme.text.secondary} />
          ) : (
            // <SHARED_SVGS.DownloadComponent className="custom-download-icon" />
            <></>
          )}
        </button>
      )}
    </div>
  );
};
