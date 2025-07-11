import React from 'react';
import { colors, SHARED_SVGS } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import { CampaignDataProps } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface ImageUploadPros {
  uploadedFile: File | undefined;
  fileSize: {
    size: number;
    unit: string;
  };
  isFileUploaded: boolean;
  fileError: string;
  cancelUpload: () => void;
  openFileSelector: () => void;
  campaignData: CampaignDataProps;
}
export const ImageUpload: React.FC<ImageUploadPros> = ({
  uploadedFile,
  fileSize,
  fileError,
  isFileUploaded,
  cancelUpload,
  openFileSelector,
  campaignData,
}) => {
  return (
    <div
      className="campaign-img-upload"
      style={{ borderColor: fileError ? 'red' : '' }}
      onClick={() => !isFileUploaded && openFileSelector()}
    >
      {fileError ? (
        <>
          <GetString
            fontSize="12px"
            text={`${uploadedFile?.name} - ${fileSize.size + fileSize.unit}`}
            fontColor="red"
          />
          <GetString fontSize="10px" text={fileError} fontColor="red" />
        </>
      ) : isFileUploaded &&
        (uploadedFile ||
          (campaignData?.imageUri && !_.isEmpty(campaignData?.imageUri))) &&
        !fileError ? (
        <img
          src={
            uploadedFile
              ? URL.createObjectURL(uploadedFile)
              : campaignData?.imageUri
          }
          alt="Uploaded"
          style={{
            width: '100%',
            height: 'auto',
          }}
        />
      ) : (
        <>
          <img
            alt="icon"
            src={SHARED_SVGS.UploadIconBlue}
            width={'16px'}
            height={'16px'}
          />
          <GetString
            text="Upload Image"
            fontColor="#32A7E8"
            fontStyle="semibold"
            showTextUnderLine
          />
        </>
      )}

      {isFileUploaded && (
        <SHARED_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={() => {
            cancelUpload();
          }}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10',
            width: '12px',
            height: '12px',
            cursor: 'pointer',
            backgroundColor: 'white',
            padding: '4px',
            borderRadius: '50%',
          }}
        />
      )}
    </div>
  );
};
