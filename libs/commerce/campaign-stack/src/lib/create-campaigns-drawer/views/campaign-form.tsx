import React from 'react';
import { ImageUpload } from './image-upload';
import { GetString, ZoInputTextArea } from '@zonofi/zo-components';
import { InputText, SHARED_SVGS } from '@zonofi/shared';
import { Radio } from '@mui/material';
import { useUploadImage } from '../hooks/useUploadImg';
import { CampaignDataProps } from '../CreateCampaignsDrawer';

interface CampaignFormProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  fileUploaded: boolean;
  setFileUploaded: React.Dispatch<React.SetStateAction<boolean>>
}
export const CampaignForm: React.FC<CampaignFormProps> = ({
  campaignData,
  onChange,
  fileUploaded,
  setFileUploaded
}) => {
  const {
    uploadedFile,
    fileError,
    fileSize,
     
    cancelUpload,
    openFileSelector,
  } = useUploadImage({ campaignData, onChange, setFileUploaded });
  return (
    <div className="campaign-form-wrapper">
      <GetString text="Campaign Details" fontStyle="semibold" />
      <div className="campaign-form">
        <div className="campaign-form-card">
          <GetString text="Campaign Image" fontStyle="semibold" />
          <GetString
            text="Accepted file formats: PNG and JPEG. Maximum file size: 5MB. Minimum image dimensions: 1280px * 720px"
            fontSize="12px"
            fontColor="#8C8C8C"
          />
          
          <ImageUpload
            openFileSelector={openFileSelector}
            uploadedFile={uploadedFile}
            fileSize={fileSize}
            campaignData={campaignData}
            fileError={fileError}
            cancelUpload={cancelUpload}
            isFileUploaded={fileUploaded}
          />
          <InputText
            name={'Campaign Name*'}
            onBlur={() => {}}
            title="Campaign Name*"
            placeholder="Enter"
            inputFieldProps={{
              value: campaignData.campaignName,
              onChange: (e) => onChange('campaignName', e.target.value),
            }}
          />
          <ZoInputTextArea
            title="Description*"
            placeholder="Enter"
            value={campaignData.campaignDescription}
            onChange={(e) => onChange('campaignDescription', e.target.value)}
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
        <div className="campaign-form-card">
          <GetString text="Products View" fontStyle="semibold" />
          {/* <div style={{ display: 'flex', gap: '16px' }}> */}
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
              <GetString text="List View" fontStyle="semibold" />
              <img src={SHARED_SVGS.ListView} />
              <GetString
                text="Display more detail information."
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
                  campaignData.productView !== 'GALLERY' ? '#758195' : '#32A7E8'
                }`,
              }}
            />
            <div className="campaign-form-radio-text">
              <GetString text="Gallery View" fontStyle="semibold" />
              <img src={SHARED_SVGS.GalleryView} />
              <GetString
                text="Display image focused view of products."
                fontSize="14px"
              />
            </div>
          </div>
          {/* </div> */}
        </div>
      </div>
    </div>
  );
};
