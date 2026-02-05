import React from 'react';
import { ScreenWrapper } from '../../layout';
import { getExtraDetails, useAppSelector } from '@zonofi/zono-money-store';
import { useParams } from 'react-router-dom';
import './upload-dispatch-note-screen.scss';

export const UploadDispatchNoteScreen: React.FC = () => {
  const { customerId = '' } = useParams();
  const customerDetails = useAppSelector(getExtraDetails);

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Upload Dispatch Note',
        subtitle: customerDetails?.customerName || '',
      }}
    >
      <></>
    </ScreenWrapper>
  );
};
