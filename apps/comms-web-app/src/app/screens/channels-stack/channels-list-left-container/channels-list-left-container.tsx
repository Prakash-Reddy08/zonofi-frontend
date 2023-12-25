import * as React from 'react';
import {
  ChannelsSidePanelHeader,
  ChannelsSidePanelList,
  ChannelsSidePanelSearch,
} from '@zonofi/comms-channels-stack';
import { globalStyles } from '@zonofi/shared';

export interface IChannelsListLeftContainerProps {
  test?: null;
}

export const ChannelsListLeftContainer = (
  props: IChannelsListLeftContainerProps
) => {
  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColAlCenterJcFlexStart,
        ...globalStyles.flex1,
        ...globalStyles.height100,
      }}
    >
      <ChannelsSidePanelHeader />
      <ChannelsSidePanelSearch />
      <ChannelsSidePanelList />
    </div>
  );
};
