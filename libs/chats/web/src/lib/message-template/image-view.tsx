import React from 'react';
import { ImageViewProps, isRedingtonMedia } from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import { useFileDownloader } from '../helpers';
import { ActivityIndicator } from 'react-native';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetMediaFromRedingtonQuery,
} from '@zonofi/seller-rtk-store';

export const ImageView: React.FC<ImageViewProps> = ({
  link = '',
  filename = '',
  templateName,
  caption,
  generateLinkParams,
}) => {
  const { downloadFile, loading } = useFileDownloader();
  const [fetchMedia] = useLazyGetMediaFromRedingtonQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const onAction = (action: 'open' | 'download', url: string) => {
    if (action === 'open') {
      window.open(url, '_blank');
    }
    if (action === 'download') {
      downloadFile(url, filename);
    }
  };
  const onMediaLink = async (type: 'open' | 'download') => {
    if (isRedingtonMedia(generateLinkParams)) {
      await fetchMedia({ workspaceId, ...generateLinkParams })
        .unwrap()
        .then(({ url }) => onAction(type, url));
    } else {
      onAction(type, link);
    }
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
      {filename.length > 0 && (
        <button
          className="download-button"
          onClick={(e) => {
            e.stopPropagation();
            onMediaLink('download');
          }}
        >
          {loading ? (
            <ActivityIndicator size={20} color={theme.text.secondary} />
          ) : (
            <SHARED_SVGS.DownloadComponent className="custom-download-icon" />
          )}
        </button>
      )}
    </div>
  );
};
