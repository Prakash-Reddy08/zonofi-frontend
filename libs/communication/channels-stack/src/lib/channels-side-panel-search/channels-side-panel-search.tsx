import { globalStyles } from '@zonofi/shared';
import * as React from 'react';

interface IChannelsSidePanelSearchProps {
  test?: any;
}

export const ChannelsSidePanelSearch: React.FunctionComponent<
  IChannelsSidePanelSearchProps
> = (props) => {
  return (
    <div
      style={{
        ...globalStyles.pL16,
        ...globalStyles.pR16,
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcSpaceBetn,
      }}
    >
      Search channel or folder
    </div>
  );
};
