import React, { useContext, useEffect, useState } from 'react';
import './sync-wapp-groups.scss';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Button, Drawer } from '@mui/material';
import { PreviewTable } from './preview-table';
import { StepsToSync } from './steps-to-sync';

export const SyncWAppGroups: React.FC<{
  open: boolean;
  setOpen: (val: boolean) => any;
}> = ({ open, setOpen }) => {
  const { theme } = useContext(ThemeContext);
  const urlParams = new URLSearchParams(window.location.search);

  const showPreview = urlParams.get('showPreview');
  const [showPreviewTable, setShowPreviewTable] = useState(false);

  useEffect(() => {
    if (showPreview) {
      setOpen(true);
      setShowPreviewTable(true);
    }
  }, [showPreview]);

  return (
    <Drawer
      open={open}
      onClose={() => {
        setOpen(false);
        setShowPreviewTable(false);
      }}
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
              onClick={() => {
                setOpen(false);
                setShowPreviewTable(false);
              }}
            />
          </Button>
        </div>
        {showPreviewTable ? (
          <PreviewTable />
        ) : (
          <StepsToSync openPreview={() => setShowPreviewTable(true)} />
        )}
      </div>
    </Drawer>
  );
};
