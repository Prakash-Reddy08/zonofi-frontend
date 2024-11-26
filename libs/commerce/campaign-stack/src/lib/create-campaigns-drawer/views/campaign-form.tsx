import React, { useContext } from 'react';
import { ImageUpload } from './image-upload';
import { GetString, ZoInputTextArea } from '@zonofi/zo-components';
import {
  InputText,
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { Radio } from '@mui/material';
import { useUploadImage } from '../hooks/useUploadImg';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { fileData } from '../hooks/useCreateCampaign';
import _ from 'lodash';
import './image-upload-modal-content.scss';

interface CampaignFormProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  fileUploaded: boolean;
  fileData: fileData;
  openUploadModal: boolean;
  uploadedFileDetails?: File;
  fileSize: {
    size: number;
    unit: string;
  };
  error: string;
  openFileSelector: () => void;
  cancelUpload: () => void;
}
export const CampaignForm: React.FC<CampaignFormProps> = ({
  campaignData,
  onChange,
  fileUploaded,
  fileData,
  openUploadModal,
  uploadedFileDetails,
  fileSize,
  error,
  openFileSelector,
  cancelUpload,
}) => {
  const { theme } = useContext(ThemeContext);

  const renderUploadButton = () => {
    return fileUploaded && !openUploadModal ? (
      <div
        className="image-modal-uploaded-container"
        style={{
          backgroundImage: _.isEmpty(error)
            ? `url(${fileData?.uri ? fileData?.uri : campaignData.imageUri})`
            : undefined,
          backgroundSize: 'cover',
          backgroundRepeat: 'repeat',
        }}
      >
        {!_.isEmpty(error) ? (
          <>
            <div
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.mB6,
                ...globalStyles.font14,
              }}
            >
              {uploadedFileDetails && uploadedFileDetails?.name}
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenterJcCenter,
              }}
            >
              <div
                style={{ ...{ color: '#9295A5' }, ...theme.fontConfig.italic }}
              >
                {`${fileSize.size} ${fileSize.unit} - `}
              </div>
              <div
                style={{
                  ...{ color: '#9295A5' },

                  ...{
                    ...theme.fontConfig.italic,
                    color: !_.isEmpty(error)
                      ? theme.status.danger
                      : theme.status.success,
                  },
                }}
              >
                {error}
              </div>
            </div>
            <div
              style={{
                backgroundColor: !_.isEmpty(error)
                  ? theme.status.danger
                  : theme.status.success,
                height: 3,
                borderRadius: 5,
                width: 150,
                alignSelf: 'center',
                marginTop: 10,
                marginBottom: 10,
              }}
            />
            <div
              style={{
                ...theme.fontConfig.bold,
                color: colors.vividSkyBlue.color,
                fontSize: 14,
              }}
              onClick={() => openFileSelector()}
            >
              Reupload File
            </div>
          </>
        ) : (
          <div className="close-icon">
            <img
              src={SHARED_SVGS.CrossIcon}
              onClick={cancelUpload}
              style={{ cursor: 'pointer', height: 12, width: 12 }}
            />
          </div>
        )}
      </div>
    ) : (
      <div
        className="image-modal-upload-container"
        onClick={() => {
          openFileSelector();
        }}
      >
        <img
          src={SHARED_SVGS.UploadFileIcon}
          alt=""
          style={{ ...globalStyles.mR8 }}
        />
        <div
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font14,
          }}
        >
          Upload image
        </div>
      </div>
    );
  };
  return (
    <div className="campaign-form-wrapper">
      <GetString text="Campaign Details" fontStyle="semibold" />
      <div className="campaign-form">
        <div className="campaign-form-card">
          <GetString text="Template View" fontStyle="semibold" />
          <div style={{ display: 'flex', gap: '16px' }}>
            <div
              className="campaign-form-radio-btn"
              style={
                campaignData.productView !== 'LIST'
                  ? { borderColor: '#D9D9D9', backgroundColor: '#ffffff' }
                  : {}
              }
            >
              <Radio
                checked={campaignData.productView === 'LIST'}
                size="small"
                value="LIST"
                onChange={() => onChange('productView', 'LIST')}
                style={{
                  padding: '0px',
                  color: `${
                    campaignData.productView !== 'LIST' ? '#758195' : '#32A7E8'
                  }`,
                }}
              />
              <div className="campaign-form-radio-text">
                <GetString text="One Frame" fontStyle="semibold" />
                <img src={SHARED_SVGS.ListView} />
                <GetString
                  text="For the single image template."
                  fontSize="14px"
                />
              </div>
            </div>
            <div
              className="campaign-form-radio-btn"
              style={
                campaignData.productView !== 'GALLERY'
                  ? { borderColor: '#D9D9D9', backgroundColor: '#ffffff' }
                  : {}
              }
            >
              <Radio
                checked={campaignData.productView === 'GALLERY'}
                size="small"
                value="GALLERY"
                onChange={() => onChange('productView', 'GALLERY')}
                style={{
                  padding: '0px',
                  color: `${
                    campaignData.productView !== 'GALLERY'
                      ? '#758195'
                      : '#32A7E8'
                  }`,
                }}
              />
              <div className="campaign-form-radio-text">
                <GetString text="Carousel" fontStyle="semibold" />
                <img src={SHARED_SVGS.GalleryView} />
                <GetString
                  text="For the multi-image swipeable template."
                  fontSize="14px"
                />
              </div>
            </div>
          </div>

          {/* </div> */}
        </div>
        <div className="campaign-form-card">
          {campaignData.productView === 'LIST' && (
            <>
              <GetString text="Campaign Image" fontStyle="semibold" />
              <GetString
                text="Accepted file formats: PNG and JPEG. Maximum file size: 5MB. Minimum image dimensions: 1280px * 720px"
                fontSize="12px"
                fontColor="#8C8C8C"
              />
              {renderUploadButton()}
            </>
          )}

          <InputText
            name={'Campaign Name*'}
            onBlur={() => {}}
            title="Campaign Name*"
            placeholder="Enter"
            inputFieldProps={{
              value: campaignData.campaignName,
              onChange: (e) => onChange('campaignName', e.target.value),
            }}
            containerStyles={{ ...globalStyles.mT10 }}
          />
          <ZoInputTextArea
            title="Description*"
            placeholder="Enter"
            value={campaignData.campaignDescription}
            onChange={(e) => onChange('campaignDescription', e.target.value)}
            containerStyles={{ ...globalStyles.mT10 }}
          />
        </div>
        <div className="campaign-form-card">
          <GetString text="Campaign Type" fontStyle="semibold" />
          <div
            className="campaign-form-radio-btn"
            style={
              campaignData.campaignType !== 'ORDER'
                ? { borderColor: '#D9D9D9', backgroundColor: '#ffffff' }
                : {}
            }
          >
            <Radio
              checked={campaignData.campaignType === 'ORDER'}
              size="small"
              value={'ORDER'}
              onChange={() => onChange('campaignType', 'ORDER')}
              style={{
                padding: '0px',
                color: `${
                  campaignData.campaignType !== 'ORDER' ? '#758195' : '#32A7E8'
                }`,
              }}
            />
            <div className="campaign-form-radio-text">
              <GetString text="Book Order" fontStyle="semibold" />
              <GetString
                text="Display products with prices for buyer to place Order"
                fontSize="14px"
              />
            </div>
          </div>
          <div
            className="campaign-form-radio-btn"
            style={
              campaignData.campaignType !== 'ENQUIRY'
                ? { borderColor: '#D9D9D9', backgroundColor: '#ffffff' }
                : {}
            }
          >
            <Radio
              checked={campaignData.campaignType === 'ENQUIRY'}
              size="small"
              value="ENQUIRY"
              onChange={() => {
                onChange('campaignType', 'ENQUIRY');
              }}
              style={{
                padding: '0px',
                color: `${
                  campaignData.campaignType !== 'ENQUIRY'
                    ? '#758195'
                    : '#32A7E8'
                }`,
              }}
            />
            <div className="campaign-form-radio-text">
              <GetString text="Book Enquiries" fontStyle="semibold" />
              <GetString
                text="Display products without prices for your buyers to enquire about prices"
                fontSize="14px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
