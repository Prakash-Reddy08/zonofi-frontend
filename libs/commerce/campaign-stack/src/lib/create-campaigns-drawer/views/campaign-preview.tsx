import React, { useContext, useRef, useState } from 'react';
import { GetString, ZoDatePicker, ZoTimePicker } from '@zonofi/zo-components';
import {
  InputText,
  SHARED_SVGS,
  globalStyles,
  ThemeContext,
} from '@zonofi/shared';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import _ from 'lodash';
import './image-upload-modal-content.scss';
import Switch from 'react-js-switch';
import { Option } from 'lucide-react';
import {
  CampaignMessage,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { processText } from './mobile-preview';

interface CampaignPreviewProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}
export const CampaignPreview: React.FC<CampaignPreviewProps> = ({
  campaignData,
  onChange,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspace = useAppSelector(getWorkspace);
  const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
    return (
      <img
        alt="icon"
        src={src}
        width={size || '20px'}
        height={size || '20px'}
        style={{ marginLeft: marginLeft || '8px', cursor: 'pointer' }}
      />
    );
  };

  return (
    <div className="campaign-preview-wrapper">
      <div className="campaign-preview">
        <div className="campaign-preview-card">
          {}
          <div className="campaign-form-card-content">
            <GetString
              text="Schedule Campaign"
              fontSize="14px"
              fontStyle="semibold"
            />
            <Switch
              value={campaignData?.scheduleEnable}
              backgroundColor={{ off: '#BFC0C2', on: '#3498db' }}
              borderColor={{ off: '#BFC0C2', on: '#3498db' }}
              size={30}
              onChange={() => {
                onChange('scheduleEnable', !campaignData?.scheduleEnable);
              }}
            />
          </div>
          {campaignData?.scheduleEnable && (
            <>
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.alignItemsCenter,
                  ...globalStyles.mT8,
                }}
              >
                <div style={{ ...globalStyles.mR16, width: '50%' }}>
                  <ZoDatePicker
                    label={'Start Date'}
                    disablePast
                    error={false}
                    onChange={(val) => {
                      onChange('startDate', val);
                    }}
                    value={campaignData?.startDate ?? ''}
                    placeholder="Select"
                    endAdornment={getImageIcon(
                      SHARED_SVGS.CalendarIcon,
                      '0px',
                      '15px'
                    )}
                    inputFieldProps={{ padding: '8px 10px' }}
                    dateFeildStyleProps={{ padding: '8px 10px' }}
                  />
                </div>
                <div>
                  <ZoTimePicker
                    label="Start Time"
                    placeholder="HH:MM AM/PM"
                    value={campaignData?.startTime ?? ''}
                    onChange={(newValue) => {
                      onChange('startTime', newValue);
                    }}
                    endAdornment={getImageIcon(SHARED_SVGS.TimeIcon, '0px')}
                    error={false}
                    inputFieldProps={{ padding: '8px 10px' }}
                  />
                </div>
              </div>

              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.alignItemsCenter,
                  ...globalStyles.mT8,
                }}
              >
                <div style={{ ...globalStyles.mR16, width: '50%' }}>
                  <ZoDatePicker
                    label={'End Date'}
                    disablePast
                    error={false}
                    onChange={(val) => {
                      onChange('endDate', val);
                    }}
                    value={campaignData?.endDate ?? ''}
                    placeholder="Select"
                    endAdornment={getImageIcon(
                      SHARED_SVGS.CalendarIcon,
                      '0px',
                      '15px'
                    )}
                    inputFieldProps={{ padding: '8px 10px' }}
                    dateFeildStyleProps={{ padding: '8px 10px' }}
                  />
                </div>
                <div>
                  <ZoTimePicker
                    label="End Time"
                    placeholder="HH:MM AM/PM"
                    value={campaignData?.endTime ?? ''}
                    onChange={(newValue) => {
                      onChange('endTime', newValue);
                    }}
                    endAdornment={getImageIcon(SHARED_SVGS.TimeIcon, '0px')}
                    error={false}
                    inputFieldProps={{ padding: '8px 10px' }}
                  />
                </div>
              </div>
            </>
          )}
        </div>

        <div className="campaign-preview-card">
          <GetString text="Template Details" fontStyle="semibold" />
          <div>
            {processText(
              {
                messages: campaignData?.messages,
                templateDescription: campaignData?.templateDescription ?? '',
              },
              theme
            )}
          </div>

          <GetString
            text={'Total Products'}
            fontColor="#afafaf"
            fontSize="12px"
            style={{ ...globalStyles.mT12 }}
          />

          <GetString
            text={campaignData?.productsIds?.length?.toString() ?? ''}
            fontSize="12px"
            fontStyle="regular"
          />

          <GetString
            text={'Total Customers'}
            fontColor="#afafaf"
            fontSize="12px"
            style={{ ...globalStyles.mT12 }}
          />

          <GetString
            text={campaignData?.customersIds?.length?.toString() ?? ''}
            fontSize="12px"
            fontStyle="regular"
          />
        </div>

        <div className="campaign-preview-card">
          <GetString text="Campaign Type" fontStyle="semibold" />
          <div className="campaign-preview-card-content">
            <GetString
              text={
                campaignData?.campaignType === 'ORDER'
                  ? 'Book Order'
                  : 'ENQUIRY'
              }
              fontStyle="semibold"
            />
            <GetString
              text={
                campaignData?.campaignType === 'ORDER'
                  ? 'Display products with prices for buyer to place Order'
                  : 'Display products without prices for your buyers to enquire about prices'
              }
              fontColor="#454545"
              fontSize="12px"
              style={{ ...globalStyles.mT6 }}
            />
          </div>
        </div>

        {campaignData?.whatsAddEnabled && (
          <div className="campaign-preview-card">
            <GetString
              text="Enable Click to Whatsapp Ads(CTWA)"
              fontStyle="semibold"
            />

            <GetString
              text={'Ad ID'}
              fontColor="#afafaf"
              fontSize="12px"
              style={{ ...globalStyles.mT12 }}
            />

            <GetString
              text={campaignData?.AddId ?? ''}
              fontSize="12px"
              fontStyle="regular"
            />

            <GetString
              text={'Post ID'}
              fontColor="#afafaf"
              fontSize="12px"
              style={{ ...globalStyles.mT12 }}
            />

            <GetString
              text={campaignData?.postId ?? ''}
              fontSize="12px"
              fontStyle="regular"
            />
          </div>
        )}
      </div>
    </div>
  );
};
