import * as React from 'react';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import { ThreadsSidePanelSearch } from './threads-side-panel-search';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { dispatch, openZoeyDrawer } from '@zonofi/seller-rtk-store';
import { Button } from '@mui/material';

export const ThreadsSidePanelHeader: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);

  const onClick = () => {
    dispatch(openZoeyDrawer());
  };
  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        borderBottom: '1px solid #BFC0C2',
        minHeight: 60,
      }}
    >
      <ThreadsSidePanelSearch />
      {/* <div
        style={{
          display: 'flex',
          padding: 10,
          paddingLeft: 0,
        }}
      >
        <Button
          className="thread-left-panel-zoey-btn comms-font-size-regular"
          variant="contained"
          onClick={onClick}
          style={{ ...theme.fontConfig.medium }}
        >
          <COMMS_SVGS.ZoeyIcon className="thread-left-panel-zoey-icon" />
          Zoey Ai
        </Button>
      </div> */}
    </div>
  );
};
