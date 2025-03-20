import React from 'react';
import { UploadedMediaDrawerHeader } from './uploaded-media-drawer-header';
import './uploaded-media-drawer.scss';
import { UploadedMediaDrawerBody } from './uploaded-media-drawer-body';

interface UploadedMediaDrawerProps {
  tabs: any[];
  tab: number;
  setTab: (val: number) => any;
  referenceFiles: {
    url: string;
    filename: string;
    uploadeddate: string;
    uploadedby: string;
    parsedOutput: string;
  }[];
}

export const UploadedMediaDrawer: React.FC<UploadedMediaDrawerProps> = ({
  tabs,
  tab,
  setTab,
  referenceFiles,
}) => {
  console.log('tab: ', tab);
  return (
    <div className="uploaded-media-drawer">
      <UploadedMediaDrawerHeader tabs={tabs} tab={tab} setTab={setTab} />
      <UploadedMediaDrawerBody referenceFiles={referenceFiles} tab={tab} />
    </div>
  );
};
