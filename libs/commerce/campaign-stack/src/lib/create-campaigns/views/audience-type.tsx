import React from 'react';
import './audience-type.scss';
import { GetString } from '@zonofi/zo-components';
import { CampaignDataProps } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { Radio } from '@mui/material';

interface AudienceTypeProps {
  onChange: (key: string, val: any) => void;
  campaignData: CampaignDataProps;
}

export const AudienceType: React.FC<AudienceTypeProps> = ({
  onChange,
  campaignData,
}) => {
  const audienceTypes = [
    {
      icon: SHARED_SVGS.Standard,
      heading: 'Standard',
      content:
        'Select customers manually from your list to create a custom campaign.',
      checked: campaignData.audienceType === 'static',
      onclick: () => {
        onChange('audienceType', 'static');
      },
    },
    {
      icon: SHARED_SVGS.Bysegments,
      heading: 'By Segments',
      content:
        'Choose a segment — Our ZoAI will automatically identify customers based on the selection.',
      checked: campaignData.audienceType === 'dynamic',
      onclick: () => {
        onChange('audienceType', 'dynamic');
      },
    },
    {
      icon: SHARED_SVGS.OnClickIcon,
      heading: 'Click to WhatsApp Ads (CTWA)',
      content:
        'Integrate with your Facebook ads. Use this data to track and optimize ad performance seamlessly.',
      checked: campaignData.audienceType === 'ctwa',
      onclick: () => {
        onChange('audienceType', 'ctwa');
      },
    },
  ];
  return (
    <div className="campaign-audience-type">
      <GetString text="Audience Type" fontSize="16px" fontStyle="semibold" />
      <GetString
        text="Pick from manual selection, Facebook ad data, or smart segmentation to reach the right customers effectively."
        fontSize="14px"
        fontColor="#8C8C8C"
      />
      <div
        className="campaign-audience-type-radio-btn"
        style={
          campaignData.audienceType !== 'static'
            ? { borderColor: '#D9D9D9' }
            : { backgroundColor: '#ebf6fd' }
        }
      >
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
          }}
        >
          <img src={SHARED_SVGS.Standard} alt="" style={{ width: '100%' }} />
          <Radio
            checked={campaignData.audienceType === 'static'}
            size="small"
            value={'static'}
            onChange={() => onChange('audienceType', 'static')}
            style={{
              padding: '0px',
              color: `${
                campaignData.audienceType !== 'static' ? '#758195' : '#32A7E8'
              }`,
            }}
          />
        </div>
        <GetString text="Standard" fontColor="14px" fontStyle="semibold" />
        <GetString
          text="Select customers manually from your list to create a custom campaign."
          fontSize="12px"
          fontColor="#8C8C8C"
        />
      </div>

      <div
        className="campaign-audience-type-radio-btn"
        style={
          campaignData.audienceType !== 'static'
            ? { borderColor: '#D9D9D9' }
            : { backgroundColor: '#ebf6fd' }
        }
      >
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
          }}
        >
          <div
            style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}
          >
            <img src={SHARED_SVGS.Standard} alt="" style={{ width: '100%' }} />
            <GetString text="Standard" fontColor="14px" fontStyle="semibold" />
          </div>
          <Radio
            checked={campaignData.audienceType === 'static'}
            size="small"
            value={'static'}
            onChange={() => onChange('audienceType', 'static')}
            style={{
              padding: '0px',
              color: `${
                campaignData.audienceType !== 'static' ? '#758195' : '#32A7E8'
              }`,
            }}
          />
        </div>

        <GetString
          text="Select customers manually from your list to create a custom campaign."
          fontSize="12px"
          fontColor="#8C8C8C"
        />
      </div>
    </div>
  );
};
