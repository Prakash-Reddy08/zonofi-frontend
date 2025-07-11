import { SHARED_PNGS } from '@zonofi/shared';
import React from 'react';

interface VideoViewProps {
  link?: string;
}

export const VideoView: React.FC<VideoViewProps> = ({ link }) => {
  return (
    <video
      controls
      src={link ? link : SHARED_PNGS.CampaignDefaultTemplateVideo}
      style={{ width: '100%', height: '100%', borderRadius: 4 }}
    >
      Your browser does not support the video tag.
    </video>
  );
};
