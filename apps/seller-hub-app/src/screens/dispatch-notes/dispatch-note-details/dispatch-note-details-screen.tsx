import React from 'react';
import { ScreenWrapper } from '../../layout';
import {
  DispatchNoteDetailsContent,
  useDispatchNoteDetails,
} from '@zonofi/seller-hub';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';

export const DispatchNoteDetailsScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const dispatchDocNo = searchParams.get('dispatchDocNo');
  const dispatchStatus = searchParams.get('dispatchStatus');
  const navigate = useNavigate();

  const {
    dispatchNoteDetails,
    isLoading,
    hideDownload,
    handleDownloadDispatchDetails,
  } = useDispatchNoteDetails();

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
        leftIcon: {
          onPress: () => {
            navigate(-1);
          },
        },
        rightIcons: [
          ...(hideDownload
            ? []
            : [
                {
                  icon: <DownloadIcon color="#ffffff" />,
                  onPress: () => {
                    handleDownloadDispatchDetails();
                  },
                },
              ]),
        ],
      }}
      disableScroll
    >
      <DispatchNoteDetailsContent
        dispatchNoteDetails={dispatchNoteDetails}
        isLoading={isLoading}
      />
    </ScreenWrapper>
  );
};
