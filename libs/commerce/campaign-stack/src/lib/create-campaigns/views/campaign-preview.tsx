import React, { useContext, useRef, useState } from 'react';
import { GetString, ZoDatePicker, ZoTimePicker } from '@zonofi/zo-components';
import {
  InputText,
  SHARED_SVGS,
  globalStyles,
  ThemeContext,
} from '@zonofi/shared';
import { CampaignDataProps } from '../CreateCampaigns';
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
          <div className="campaign-form-card-content">
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <GetString
                text="Schedule Campaign"
                fontSize="14px"
                fontStyle="semibold"
              />
              <GetString
                text="Optional"
                fontSize="12px"
                style={{
                  backgroundColor: '#F0F0F0',
                  borderRadius: 4,
                  padding: 4,
                  ...globalStyles.mT4,
                  ...globalStyles.mL4,
                }}
              />
            </div>

            <Switch
              value={campaignData?.scheduleEnable}
              backgroundColor={{ off: '#BFC0C2', on: '#2ABB7F' }}
              borderColor={{ off: '#BFC0C2', on: '#2ABB7F' }}
              size={30}
              onChange={() => {
                onChange('scheduleEnable', !campaignData?.scheduleEnable);
              }}
            />
          </div>
          {campaignData?.scheduleEnable && (
            <>
              <div className="scheduler-tool-tip-info">
                <img src={SHARED_SVGS.InfoIcon} />
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexColumn,
                    ...globalStyles.mL12,
                  }}
                >
                  <GetString
                    text={'Tip'}
                    fontStyle="semibold"
                    fontSize="12px"
                  />
                  <GetString
                    text={
                      'Always schedule campaign for 10:00 AM to reach early morning buyers and boost visibility.'
                    }
                    fontSize="12px"
                  />
                </div>
              </div>
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenterJcSpaceBetn,
                  width: '100%',
                  gap: 8,
                }}
              >
                <div style={{ width: '30%' }}>
                  <ZoDatePicker
                    label={''}
                    disablePast
                    error={false}
                    onChange={(val) => {
                      onChange('startDate', val);
                    }}
                    isRequired={true}
                    title={'Activating on'}
                    value={campaignData?.startDate ?? ''}
                    placeholder="DD/MM/YYYY"
                    endAdornment={getImageIcon(
                      SHARED_SVGS.CalendarIcon,
                      '0px',
                      '15px'
                    )}
                    height={38}
                    inputFieldProps={{ padding: '8px 10px' }}
                    dateFeildStyleProps={{ padding: '8px 10px' }}
                  />
                </div>
                <div style={{ width: '20%', ...globalStyles.mT20 }}>
                  <ZoTimePicker
                    label=""
                    placeholder="HH:MM"
                    value={campaignData?.startTime ?? ''}
                    onChange={(newValue) => {
                      onChange('startTime', newValue);
                    }}
                    endAdornment={getImageIcon(SHARED_SVGS.TimeIcon, '0px')}
                    error={false}
                    inputFieldProps={{ padding: '8px 10px' }}
                  />
                </div>

                <div style={{ width: '30%' }}>
                  <ZoDatePicker
                    title={'Expiring on'}
                    label={''}
                    disablePast
                    error={false}
                    onChange={(val) => {
                      onChange('endDate', val);
                    }}
                    height={38}
                    isRequired={true}
                    value={campaignData?.endDate ?? ''}
                    placeholder="DD/MM/YYYY"
                    endAdornment={getImageIcon(
                      SHARED_SVGS.CalendarIcon,
                      '0px',
                      '15px'
                    )}
                    inputFieldProps={{ padding: '8px 10px' }}
                    dateFeildStyleProps={{ padding: '8px 10px' }}
                  />
                </div>

                <div style={{ width: '20%', ...globalStyles.mT20 }}>
                  <ZoTimePicker
                    label=""
                    placeholder="HH:MM"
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

              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.alignItemsCenter,
                  ...globalStyles.mT8,
                }}
              ></div>
            </>
          )}
        </div>

        <div className="campaign-preview-card">
          <GetString text="Details" fontStyle="semibold" />
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <div style={{width: '50%'}}>
              <GetString
                text={'Campaign Name'}
                fontColor="#8C8C8C"
                fontSize="12px"
                style={{ ...globalStyles.mT12 }}
              />

              <GetString
                text={campaignData?.campaignName}
                fontSize="12px"
                fontStyle="regular"
              />
            </div>

            <div style={{width: '50%'}}>
              <GetString
                text={'Campaign Type'}
                fontColor="#8C8C8C"
                fontSize="12px"
                style={{ ...globalStyles.mT12 }}
              />

              <GetString
                text={
                  campaignData?.campaignType === 'ORDER'
                    ? 'Book Order'
                    : 'ENQUIRY'
                }
                fontSize="12px"
                fontStyle="regular"
              />
            </div>
          </div>

          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <div style={{width: '50%'}}>
              <GetString
                text={'Total Products'}
                fontColor="#8C8C8C"
                fontSize="12px"
                style={{ ...globalStyles.mT12 }}
              />

              <GetString
                text={campaignData?.productsIds?.length?.toString() ?? ''}
                fontSize="12px"
                fontStyle="regular"
              />
            </div>

            <div style={{width: '50%'}}>
              <GetString
                text={'Total Customers'}
                fontColor="#8C8C8C"
                fontSize="12px"
                style={{ ...globalStyles.mT12 }}
              />

              <GetString
                text={campaignData?.totalCustomers?.toString() ?? ''}
                fontSize="12px"
                fontStyle="regular"
              />
            </div>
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
