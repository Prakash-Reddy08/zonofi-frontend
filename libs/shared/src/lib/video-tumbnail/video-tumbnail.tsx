import React, { useEffect, useRef, useState } from 'react';
import { SHARED_PNGS } from '../assets';

interface VideoThumbnailProps {
  src: string;
  width?: number;
  height?: number;
  captureTimeSec?: number;
}

export const VideoThumbnail: React.FC<VideoThumbnailProps> = ({
  src,
  width = 320,
  height = 180,
  captureTimeSec = 1,
}) => {
  const [thumbDataUrl, setThumbDataUrl] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.src = src;
    video.preload = 'metadata';

    const handleLoadedMeta = () => {
      // seek to the desired time
      video.currentTime = Math.min(captureTimeSec, video.duration);
    };

    const handleSeeked = () => {
      // draw frame to canvas
      const canvas = canvasRef.current!;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(video, 0, 0, width, height);
      // grab as data URL
      setThumbDataUrl(canvas.toDataURL('image/png'));
    };

    video.addEventListener('loadedmetadata', handleLoadedMeta);
    video.addEventListener('seeked', handleSeeked);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMeta);
      video.removeEventListener('seeked', handleSeeked);
    };
  }, [src, width, height, captureTimeSec]);

  return (
    <>
      {thumbDataUrl ? (
        <img
          src={thumbDataUrl}
          alt="video thumbnail"
          width={width}
          height={height}
          style={{ borderRadius: 4 }}
        />
      ) : (
        <img
          src={SHARED_PNGS.CampaignDefaultTemplateVideo}
          width={width}
          height={height}
        />
      )}
      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </>
  );
};
