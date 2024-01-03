import { Drawer } from '@mui/material';
import * as React from 'react';

export interface IChannelDetailDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function ChannelDetailsDrawer(props: IChannelDetailDrawerProps) {
  return (
    <Drawer anchor={'right'} open={false} onClose={() => props.onClose()}>
      {/* {renderHeader && renderHeader()}
      <div className={classes.menu}>
        {isMenuScrollable && <div className={classes.scrollAreaShading} />}
        <OverlayScrollbarsComponent
          options={{
            className: clsx('os-theme-light', classes.scrollbarRoot),
            autoUpdate: false,
            overflowBehavior: { x: 'hidden', y: 'scroll' },
            scrollbars: {
              visibility: downMd ? 'hidden' : 'auto',
            },
            callbacks: {
              onOverflowChanged({ yScrollable }) {
                setScrollable(yScrollable);
              },
            },
          }}
        >
          <div
            role="presentation"
            onClick={mobileView ? (onClose as () => void) : null}
          >
            <List component="nav" disablePadding={mobileView} {...listProps}>
              {children}
              {mobileView && LogOutButton}
            </List>
          </div>
        </OverlayScrollbarsComponent>
      </div>
    
      {renderFooter && renderFooter()} */}
      <div style={{ width: '100vw', height: '100vh', background: 'red' }}></div>
    </Drawer>
  );
}
