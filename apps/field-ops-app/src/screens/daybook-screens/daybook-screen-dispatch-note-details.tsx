import React, { useCallback } from 'react';
import { ScreenWrapper } from '../layout';
import { useSearchParams } from 'react-router-dom';
import {
  createBlobObj,
  DispatchNoteDetailsContent,
  handleDownload,
  NetworkStatus,
  useDispatchNoteDetails,
} from '@zonofi/seller-hub';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import './daybooks-screen-dispatch-note-details.scss';
import { getExtraDetails, useAppSelector } from '@zonofi/zono-money-store';

export const DaybookScreenDispatchNoteDetails: React.FC = () => {
  const [searchParams] = useSearchParams();
  const dispatchDocNo = searchParams.get('dispatchDocNo');
  const dispatchStatus = searchParams.get('dispatchStatus');

  const customerDetails = useAppSelector(getExtraDetails);

  const { dispatchNoteDetails, isLoading } = useDispatchNoteDetails();

  const handleDownloadDispatchDetails = useCallback(async () => {
    if (dispatchNoteDetails) {
      const url = dispatchNoteDetails?.docs?.[0]?.url;
      if (url) {
        const blobObj = await createBlobObj(url);
        const fileType = blobObj.type;
        console.log('fileType : ', fileType);
        const fileName = `${customerDetails?.customerName ?? ''}_dispatch_details.${fileType.split('/')[1]}`;
        if (blobObj) {
          handleDownload(blobObj, fileName);
        }
      }
    }
  }, [customerDetails, dispatchNoteDetails]);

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
            onPress: () => {
              handleDownloadDispatchDetails();
            },
          },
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
