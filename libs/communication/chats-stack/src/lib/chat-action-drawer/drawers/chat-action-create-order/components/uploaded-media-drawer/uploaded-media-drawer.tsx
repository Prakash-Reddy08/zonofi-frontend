import React from 'react';
import { UploadedMediaDrawerHeader } from './uploaded-media-drawer-header';
import './uploaded-media-drawer.scss';
import { Drawer } from '@mui/material';
import { UploadedMediaDrawerBody } from './uploaded-media-drawer-body';
import { ReferenceImage } from '../../hooks/interface';

interface UploadedMediaDrawerProps {
  tabs: any[];
  tab: number;
  setTab: (val: number) => any;
  referenceImages: ReferenceImage[];
  isDrawerOpen: boolean;
  setIsSecondaryDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const UploadedMediaDrawer: React.FC<UploadedMediaDrawerProps> = ({
  tabs,
  tab,
  setTab,
  referenceImages,
  isDrawerOpen,
  setIsSecondaryDrawerOpen,
}) => {
  return (
    <Drawer
      open={isDrawerOpen}
      onClose={() => setIsSecondaryDrawerOpen(!isDrawerOpen)}
    >
      <div className="uploaded-media-drawer">
        <UploadedMediaDrawerHeader tabs={tabs} tab={tab} setTab={setTab} />
        <UploadedMediaDrawerBody referenceImages={referenceImages} />
      </div>
    </Drawer>
  );
};
