import { Button } from '@mui/material';
import { CFA_COMMERCE_APP_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { GetStatus, GetString } from '@zonofi/ui-components';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export const CampaignDetailHeader: React.FC = () => {
  const navigate = useNavigate();
  const getColor = (status: string) => {
    if (status === 'not published') {
      return {
        bgColor: '#fdf3ec',
        fontColor: '#F08943',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };
  return (
    <div className="campaign-detail-header">
      <div className="campaign-detail-header-back-btn">
        <img
          alt="back-btn"
          src={SHARED_SVGS.BackArrowLT}
          height={'16px'}
          width={'16px'}
          style={{ cursor: 'pointer' }}
          onClick={() => navigate(CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST)}
        />
        <GetString
          text={'Detail View'}
          fontSize="16px"
          fontStyle="semibold"
          fontColor="#595959"
        />
        <GetStatus
          text={'Published'}
          bgColor={getColor('Published').bgColor}
          fontColor={getColor('Published').fontColor}
        />
      </div>
      <Button
        variant="outlined"
        style={{
          borderColor: '#32A7E8',
          height: '34px',
          padding: '6px 12px',
        }}
        endIcon={<img src={SHARED_SVGS.DownArrowBlue} />}
      >
        <GetString
          text="Actions"
          fontColor="#32A7E8"
          fontSize="16px"
          fontStyle="semibold"
        />
      </Button>
    </div>
  );
};
