import React from 'react';
import { ImageUpload } from './image-upload';
import { GetString, InputTextArea } from '@zonofi/ui-components';
import { InputText } from '@zonofi/shared';
import { Radio } from '@mui/material';

export const CampaignForm: React.FC = () => {
  return (
    <div className='campaign-form-wrapper'>
      <GetString text="Campaign Details" fontStyle="semibold" />
      <div className="campaign-form">
        <div className="campaign-form-card">
          <GetString text="Campaign Image" fontStyle="semibold" />
          <GetString
            text="Accepted file formats: PNG and JPEG. Maximum file size: 5MB. Minimum image dimensions: 1280px * 720px"
            fontSize="12px"
            fontColor="#8C8C8C"
          />
          <ImageUpload />
          <InputText
            name={'Campaign Name*'}
            onBlur={() => {}}
            title="Campaign Name*"
            placeholder="Enter"
            inputFieldProps={{
              // value:''
              onChange: (e) => {},
            }}
          />
          <InputTextArea
            title="Description*"
            placeholder="Enter"
            onChange={() => {}}
          />
        </div>
        <div className="campaign-form-card">
          <GetString text="Campaign Type" fontStyle="semibold" />
          <div className="campaign-form-radio-btn">
            <Radio
              checked={false}
              size="small"
              value="bookOrder"
              onChange={(e) => {}}
              style={{
                padding: '0px',
                color: `${false ? '#758195' : '#32A7E8'}`,
              }}
            />
            <div className="campaign-form-radio-text">
              <GetString text="Book Order" fontStyle="semibold" />
              <GetString
                text="Display products with prices for buyer to place Order"
                fontSize="12px"
              />
            </div>
          </div>
          <div className="campaign-form-radio-btn">
            <Radio
              checked={false}
              size="small"
              value="bookEnquiries"
              onChange={(e) => {}}
              style={{
                padding: '0px',
                color: `${false ? '#758195' : '#32A7E8'}`,
              }}
            />
            <div className="campaign-form-radio-text">
              <GetString text="Book Enquiries" fontStyle="semibold" />
              <GetString
                text="Display products without prices for your buyers to enquire about prices"
                fontSize="12px"
              />
            </div>
          </div>
        </div>
        <div className="campaign-form-card">
          <GetString text="Products View" fontStyle="semibold" />
          <div className="campaign-form-radio-btn">
            <Radio
              checked={false}
              size="small"
              value="listView"
              onChange={(e) => {}}
              style={{
                padding: '0px',
                color: `${false ? '#758195' : '#32A7E8'}`,
              }}
            />
            <div className="campaign-form-radio-text">
              <GetString text="List View" fontStyle="semibold" />
              <GetString
                text="Display more detail information."
                fontSize="12px"
              />
            </div>
          </div>
          <div className="campaign-form-radio-btn">
            <Radio
              checked={false}
              size="small"
              value="galleryView"
              onChange={(e) => {}}
              style={{
                padding: '0px',
                color: `${false ? '#758195' : '#32A7E8'}`,
              }}
            />
            <div className="campaign-form-radio-text">
              <GetString text="Gallery View" fontStyle="semibold" />
              <GetString
                text="Display image focused view of products."
                fontSize="12px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
