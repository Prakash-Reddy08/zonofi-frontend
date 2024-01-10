import { useRef, useEffect } from 'react';
import { FilePayload, MessageFile, MessagePayload } from './types';
import { dispatch, mediaApi } from '@zonofi/seller-rtk-store';

export const getNameInitials = (name: string): string => {
  if (!name || !name.length) return '';
  const nameSplit = name.split(' ');
  const initials =
    nameSplit.length === 1
      ? nameSplit[0].substring(0, 2)
      : nameSplit[0][0] + nameSplit[1][0];
  return initials.toUpperCase();
};

export const getPredefinedColor = (uuid: string): string => {
  if (!uuid || !uuid.length) return;
  const colors = [
    '#80deea',
    '#9fa7df',
    '#aed581',
    '#ce93d8',
    '#ef9a9a',
    '#ffab91',
    '#ffe082',
  ];
  const sum = uuid
    .split('')
    .map((c) => c.charCodeAt(0))
    .reduce((a, b) => a + b);
  return colors[sum % colors.length];
};

export const usePrevious = <T>(value: T): T => {
  const ref = useRef<T>(value);

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
};

export function isFilePayload(
  message: MessagePayload | FilePayload
): message is FilePayload {
  return (message as MessagePayload)?.files?.length !== 0;
}

export const getMediaUrl = async (
  messageId: string,
  channelId: string,
  userId: string,
  file: MessageFile,
  method: 'get' | 'put'
) => {
  const signedUrl: any = await dispatch(
    mediaApi.endpoints.getSignUrl.initiate({
      fileName: `/${file.name}`,
      type: file.type?.startsWith('image') ? 'pdf' : 'image',
      contentType: file.type,
      destination: 'channels',
      method,
      channelId,
      messageId,
      userId,
    })
  );
  const { presignedUrl } = signedUrl?.data || {};
  return presignedUrl as string;
};
