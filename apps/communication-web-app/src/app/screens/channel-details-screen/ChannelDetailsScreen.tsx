import React from 'react';
import { GradientView } from '@zonofi/seller-design-system';

import { ChannelDetails } from '@zonofi/seller-channels-stack';
import { useSearchParams } from 'react-router-dom';

export const ChannelDetailsScreen: React.FC = () => {
  const [queryParameters] = useSearchParams();
  const channelId = queryParameters.get('channelId');
  return (
    <GradientView>
      <ChannelDetails channelId={channelId} />
    </GradientView>
  );
};
