import React, { useEffect, useRef, useState } from 'react';
import { chatStyles, useHandleMediaDownload } from '@zonofi/chats-common';
import { FileParams, theme } from '@zonofi/common';
import { ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  MultiToastType,
  updateActionToastData,
} from '@zonofi/seller-rtk-store';
import { useFileDownloader } from '../../helpers/download-file';
import './audio-bubble.scss';
import { SHARED_SVGS } from '@zonofi/shared';

export const AudioBubble: React.FC<FileParams> = ({
  filename = '',
  link,
  generateLinkParams,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const { downloadFile, loading } = useFileDownloader();

  const onSuccess = (url: string, action: 'open' | 'download') => {
    if (action === 'open') {
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
    if (action === 'download') {
      downloadFile(url, filename);
    }
  };

  const onError = () =>
    dispatch(
      updateActionToastData({
        visibility: true,
        title: 'Error downloading audio',
        description:
          'Unable to download audio at the moment, please try after sometime',
        type: MultiToastType.ERROR,
      })
    );

  const { getMedia, isLoading } = useHandleMediaDownload({
    onSuccess,
    onError,
    filename,
    link,
  });

  const getAudioLink = async (action: 'open' | 'download') => {
    if (generateLinkParams) await getMedia(generateLinkParams, action);
  };

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio?.src) {
      // first click, need to fetch media
      await getAudioLink('open');
      return;
    }

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const download = async (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    event.stopPropagation();
    await getAudioLink('download');
  };

  const handleSeek = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const audio = audioRef.current;
    const progressBar = progressBarRef.current;
    if (!audio || !progressBar) return;

    const rect = progressBar.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const width = rect.width;
    const newTime = (clickX / width) * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time: number): string => {
    if (isNaN(time)) return '0:00';
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60)
      .toString()
      .padStart(2, '0');
    return `${m}:${s}`;
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return () => {};

    const updateTime = () => setCurrentTime(audio.currentTime);
    const setAudioData = () => setDuration(audio.duration);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', setAudioData);
    audio.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', setAudioData);
    };
  }, []);

  return (
    <div
      className="chat-flexRowAlCenterJcSpaceBetn audio-view"
      style={{ borderColor: `${theme.text.secondary}80` }}
      onClick={() => togglePlayPause()}
    >
      <div className="chat-flexRowAlCenter file-container">
        <div className="play-icon">
          <Icon
            name={isPlaying ? 'pause' : 'play'}
            type="feather"
            size={20}
            color={theme.text.primary}
          />
        </div>
        <div className="audio-info">
          <audio ref={audioRef} preload="metadata" />
          <div
            className="progress-bar"
            ref={progressBarRef}
            onClick={handleSeek}
          >
            <div
              className="progress"
              style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
            ></div>
          </div>
          <div
            className="duration-text"
            style={chatStyles.fontRegular10Secondary}
          >
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>
      </div>

      {loading || isLoading ? (
        <ActivityIndicator size={20} color={theme.text.secondary} />
      ) : (
        <div onClick={download}>
          <img src={SHARED_SVGS.DownloadBlue} alt="" />
        </div>
      )}
    </div>
  );
};
