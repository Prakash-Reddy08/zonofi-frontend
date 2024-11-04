import React from 'react';
import { ImageUpload } from './image-upload';
import { GetString, InputTextArea } from '../../../ui-components/src';
import { InputText } from '../../../shared/src';

export const CampaignForm: React.FC = () => {
  return (
    <div className="campaign-form">
      <GetString text="Campaign Details" fontStyle="semibold" />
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
        {' '}
        <GetString text="Campaign Type" fontStyle="semibold" />
      </div>
      <div className="campaign-form-card">
        <GetString text="Products View" fontStyle="semibold" />
      </div>
    </div>
  );
};
