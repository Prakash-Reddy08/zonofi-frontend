import React from 'react';
import { ChannelsSidePanelSearch } from '@zonofi/comms-channels-stack';
import { globalStyles } from '@zonofi/shared';
import { ThreadsSidePanelHeader } from './threads-side-panel-header';
import { ThreadsSidePanelList } from './threads-side-panel-list';

export const ThreadsListLeftContainer: React.FC = () => {
  return (
    <div
      style={{
        ...globalStyles.posRelative,
        ...globalStyles.displayFlex,
        ...globalStyles.flexColAlCenterJcFlexStart,
        ...globalStyles.flex1,
        ...globalStyles.height100,
      }}
    >
      <ThreadsSidePanelHeader />
      <ChannelsSidePanelSearch />
      <ThreadsSidePanelList />
    </div>
  );
};
