import { Button, Skeleton } from '@mui/material';
import { CFA_COMMERCE_APP_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { GetStatus, GetString } from '@zonofi/zo-components';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useHeader } from '../hooks/useHeader';
import {
  CampaignDetails,
  PublishStatus,
  dispatch,
  getActiveTourTooltipIndex,
  updateActiveTourTooltipIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface CampaignDetailsHeaderProps {
  campaginDetails: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
  onPublish: () => void;
  onRefresh: () => void;
}

export const CampaignDetailHeader: React.FC<CampaignDetailsHeaderProps> = ({
  campaginDetails,
  onPublish,
  onRefresh,
}) => {
  const navigate = useNavigate();
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const { actionButtonOptions, openAction, getColor, setOpenAction } =
    useHeader({
      customerCount: campaginDetails?.data?.customerCount,
      onPublish,
      isPublished: campaginDetails?.data?.status
        ? campaginDetails?.data?.status === PublishStatus?.PUBLISHED
        : false,
    });

  return (
    <div className="campaign-detail-header">
      <div className="campaign-detail-header-back-btn">
        <img
          alt="back-btn"
          src={SHARED_SVGS.LeftArrowIcon}
          height={'20px'}
          width={'20px'}
          onClick={() => navigate(CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST)}
          className="campaign-detail-header-back-btn-img"
        />
        <GetString
          text={'Detail View'}
          fontSize="16px"
          fontStyle="semibold"
          fontColor="#595959"
        />
        {campaginDetails?.data?.status && (
          <GetStatus
            text={campaginDetails?.data?.status}
            bgColor={getColor(campaginDetails?.data?.status).bgColor}
            fontColor={getColor(campaginDetails?.data?.status).fontColor}
          />
        )}
      </div>

      <div
        className="campaign-analytics-card-header-action-btn"
        style={{ display: 'flex', alignItems: 'center' }}
      >
        <div
          onClick={onRefresh}
          style={{
            cursor: 'pointer',
            marginRight: '10px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <img
            width={'20px'}
            height={'20px'}
            src={SHARED_SVGS.RefreshIconCampaign}
            style={{ marginRight: '4px' }}
          />
          <GetString
            text="Refresh"
            fontColor="#32A7E8"
            fontSize="16px"
            fontStyle="semibold"
          />
        </div>
        <Button
          variant="outlined"
          style={{
            borderColor: '#32A7E8',
            height: '34px',
            padding: '6px 12px',
          }}
          onClick={() => {
            setOpenAction(!openAction);
            dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
          }}
          endIcon={<img src={SHARED_SVGS.DownArrowBlue} />}
          className="tour-campaign-actions-button"
        >
          <GetString
            text="Actions"
            fontColor="#32A7E8"
            fontSize="16px"
            fontStyle="semibold"
          />
        </Button>
        {openAction && (
          <div className="campaign-analytics-card-header-action-btn-option-list">
            {actionButtonOptions.options.map((option) => (
              <GetString
                text={option.text}
                icon={option.icon}
                onClick={() => {
                  option.onClick();
                  setOpenAction(false);
                }}
                className="campaign-analytics-card-header-action-btn-option"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
