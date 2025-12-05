import React from 'react';
import { ScreenWrapper } from '../layout';
import { useSearchParams } from 'react-router-dom';
import { DispatchNoteDetailsContent, NetworkStatus } from '@zonofi/seller-hub';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import './daybooks-screen-dispatch-note-details.scss';

export const DaybookScreenDispatchNoteDetails: React.FC = () => {
  const [searchParams] = useSearchParams();
  const dispatchDocNo = searchParams.get('dispatchDocNo');
  const dispatchStatus = searchParams.get('dispatchStatus');
  return (
    <ScreenWrapper
      headerProps={{
        title: dispatchDocNo ?? 'N/A',
        ...(dispatchStatus &&
          dispatchStatus?.length > 0 && {
            titleTag: (
              <span className={`dispatch-status ${dispatchStatus}`}>
                {dispatchStatus}
              </span>
            ),
          }),
        subtitle: 'Dispatch Note',
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
          {
            icon: <DownloadIcon color="#ffffff" />,
            onPress: () => {},
          },
        ],
      }}
      disableScroll
    >
      <DispatchNoteDetailsContent />
    </ScreenWrapper>
  );
};
