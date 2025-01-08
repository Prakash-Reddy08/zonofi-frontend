import { AllInclusiveTable } from '@zonofi/shared';
import React from 'react';
import { useChannelMedia } from '../hooks/useChannelMedia';
import './channel-media-view.scss';
interface IChannelMediaView {
  channelId: string;
}
export const ChannelMediaView: React.FC<IChannelMediaView> = ({
  channelId,
}) => {
  const { columnData, columns } = useChannelMedia({
    channelId,
  });
  return (
    <div className="channel-media-warper">
      <AllInclusiveTable
        columns={columns}
        data={columnData}
        tableContainerStyles={{ overflow: 'scroll' }}
      />
    </div>
  );
};
