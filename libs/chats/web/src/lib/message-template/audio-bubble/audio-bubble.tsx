import React, { useEffect, useRef, useState } from 'react';
import {
  chatStyles,
  MediaAction,
  useHandleMediaDownload,
} from '@zonofi/chats-common';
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

  const hasRetriedRef = useRef(false); // ✅ single retry guard

  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isError, setIsError] = useState(false);

  const { downloadFile, loading } = useFileDownloader();

  const onSuccess = async (url: string, action: MediaAction) => {
    if (action === 'open' && audioRef.current) {
      const audio = audioRef.current;

      hasRetriedRef.current = false; // ✅ reset retry once success happens

      audio.pause();
      audio.src = url;

      // Wait until browser can play safely
      await new Promise<void>((resolve) => {
        const onCanPlay = () => {
          audio.removeEventListener('canplay', onCanPlay);
          resolve();
        };

        audio.addEventListener('canplay', onCanPlay);
      });

      try {
        await audio.play();
        setIsPlaying(true);
      } catch (err) {
        console.warn('audio.play() failed:', err);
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
    await getMedia(generateLinkParams, action);
  };

  const handleAudioError = async () => {
    // Clear any pending retry

    if (isError || hasRetriedRef.current) {
      console.error('Audio failed even after S3 retry — stopping loop');
      return;
    }

    if (!generateLinkParams) return;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
    }
    setIsError(true);
    await getMedia(generateLinkParams, 'open', true);
  };

  const togglePlayPause = async () => {
    const audio = audioRef.current;

    if (!audio?.src) {
      await getAudioLink('open');
      return;
    }

    try {
      if (audio.paused) {
        await audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    } catch (err) {
      console.warn('toggle play failed:', err);
    }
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

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, '0');

    return `${minutes}:${seconds}`;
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
      onClick={togglePlayPause}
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
          <audio ref={audioRef} preload="metadata" onError={handleAudioError} />

          <div
            className="progress-bar"
            ref={progressBarRef}
            onClick={handleSeek}
          >
            <div
              className="progress"
              style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
            />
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
