import React from 'react';
import './audience-type.scss';
import { GetString } from '@zonofi/zo-components';
import {
  CampaignActionType,
  CampaignDataProps,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { Radio } from '@mui/material';

interface AudienceTypeProps {
  onChange: (key: string, val: any) => void;
  campaignData: CampaignDataProps;
  actionType: CampaignActionType;
}

export const AudienceType: React.FC<AudienceTypeProps> = ({
  onChange,
  campaignData,
  actionType,
}) => {
  const audienceTypes = [
    {
      icon: SHARED_SVGS.Standard,
      heading: 'Standard',
      value: 'static',
      content:
        'Select customers manually from your list to create a custom campaign.',
      checked: campaignData.audienceType === 'static',
      onclick: () => {
        onChange('audienceType', 'static');
        onChange('adSource', '');
      },
    },
    {
      icon: SHARED_SVGS.Bysegments,
      heading: 'By Segments',
      value: 'dynamic',
      content:
        'Choose a segment — Our ZoAI will automatically identify customers based on the selection.',
      checked:
        campaignData.audienceType === 'dynamic_rule' ||
        campaignData.audienceType === 'dynamic_algo',
      onclick: () => {
        onChange('audienceType', 'dynamic_rule');
        onChange('adSource', '');
      },
    },
    {
      icon: SHARED_SVGS.OnClickIcon,
      heading: 'Smart Lead Sources',
      value: 'ctwa',
      content:
        'Integrate with your Facebook ads. Use this data to track and optimize ad performance seamlessly.',
      checked: campaignData.audienceType === 'ctwa',
      onclick: () => {
        onChange('audienceType', 'ctwa');
        onChange('adSource', 'CTWA');
      },
    },
    {
      icon: SHARED_SVGS.EventsIcon,
      heading: 'Events',
      value: 'events',
      content:
        'Target customers whenever there is a new product launch/new pricelist',
      checked: campaignData.audienceType === 'events',
      onclick: () => {
        onChange('audienceType', 'events');
        onChange('adSource', '');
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

      {audienceTypes?.map((item) => (
        <div
          className="campaign-audience-type-radio-btn"
          style={
            !item?.checked
              ? {
                  borderColor: '#D9D9D9',
                  ...(actionType === CampaignActionType.CUSTOMER_EDIT
                    ? {
                        backgroundColor: 'rgb(244 244 244)',
                        borderColor: '#d9d7d7',
                        cursor: 'default',
                      }
                    : {}),
                }
              : {
                  backgroundColor: '#ebf6fd',
                  ...(actionType === CampaignActionType.CUSTOMER_EDIT
                    ? { cursor: 'default' }
                    : {}),
                }
          }
          onClick={() => {
            if (actionType !== CampaignActionType.CUSTOMER_EDIT) {
              item?.onclick();
            }
          }}
        >
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcSpaceBetn,
            }}
          >
            <img src={item?.icon} alt="" />
            <Radio
              checked={item?.checked}
              size="small"
              value={item?.value}
              // onChange={() => item?.onclick()}
              style={{
                padding: '0px',
                color: `${!item?.checked ? '#758195' : '#32A7E8'}`,
              }}
            />
          </div>
          <GetString
            text={item?.heading}
            fontColor="14px"
            fontStyle="semibold"
          />
          <GetString text={item?.content} fontSize="12px" fontColor="#8C8C8C" />
        </div>
      ))}
    </div>
  );
};
