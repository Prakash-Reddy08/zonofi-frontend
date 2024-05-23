import React, { useContext } from 'react';
import './sync-wapp-groups.scss';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Button, Drawer } from '@mui/material';
import { PreviewTable } from './preview-table';

export const SyncWAppGroups: React.FC<{
  open: boolean;
  setOpen: (val: boolean) => any;
}> = ({ open, setOpen }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <Drawer
      open={open}
      onClose={() => setOpen(false)}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      style={{
        backdropFilter: 'blur(8px)',
      }}
      id="sync-wapp-groups"
    >
      <div className="sync-wapp-groups-root">
        <div className="sync-wapp-groups-header">
          <div>
            <span
              className=" comms-font-size-medium"
              style={{ ...theme.fontConfig.semiBold }}
            >
              Sync WhatsApp Groups
            </span>
          </div>
          <Button className="sync-wapp-groups-close">
            <img
              src={SHARED_SVGS.CloseIconOutline}
              onClick={() => setOpen(false)}
            />
          </Button>
        </div>
        <PreviewTable />
      </div>
    </Drawer>
  );
};
