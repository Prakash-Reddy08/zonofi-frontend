import React, { useEffect, useRef, useState } from 'react';
import { SHARED_PNGS, SHARED_SVGS } from '../assets';

interface VideoThumbnailProps {
  src: string;
  width?: number;
  height?: number;
  captureTimeSec?: number;
  isHover?: boolean;
}

export const VideoThumbnail: React.FC<VideoThumbnailProps> = ({
  src,
  width = 320,
  height = 180,
  captureTimeSec = 1,
  isHover = false,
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
        <div
          style={{
            borderRadius: 4,
            position: 'relative',
            width,
            height,
            overflow: 'hidden',
            ...(isHover ? { border: '3px solid #BFBFBF' } : {}),
          }}
        >
          <img
            src={thumbDataUrl}
            alt="video thumbnail"
            width={width}
            height={height}
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          {isHover && (
            <img
              src={SHARED_SVGS.PlayButton}
              alt="Play"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 999999999,
                opacity: 0.9,
              }}
            />
          )}
        </div>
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
