import { Button } from '@mui/material';
import { CFA_COMMERCE_APP_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import { GetStatus, GetString } from '@zonofi/zo-components';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useHeader } from '../hooks/useHeader';
import {
  CampaignDetails,
  dispatch,
  getActiveChecklistItemIndex,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getTourDataFromFirbase,
  PublishStatus,
  updateActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
  useAppSelector,
  updateTourItemsThroughNormalFlow,
  updateTourProgress,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';

interface CampaignDetailsHeaderProps {
  campaginDetails: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
  onPublish: () => void;
  onRefresh: () => void;
  onEdit: () => void;
  onDelete: () => void;
  isAllowDelete: boolean;
}

export const CampaignDetailHeader: React.FC<CampaignDetailsHeaderProps> = ({
  campaginDetails,
  onPublish,
  onRefresh,
  onEdit,
  onDelete,
  isAllowDelete,
}) => {
  const navigate = useNavigate();

  const isTourActive = useAppSelector(getIsTourActive);
  const activeTourStepIndex = useAppSelector(getActiveTourTooltipIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);

  const { actionButtonOptions, openAction, getColor, setOpenAction } =
    useHeader({
      customerCount: campaginDetails?.data?.customerCount,
      onPublish,
      isPublished: campaginDetails?.data?.status
        ? campaginDetails?.data?.status === PublishStatus?.PUBLISHED
        : false,
      onEdit,
      onDelete,
      isAllowDelete,
      data: campaginDetails?.data,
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
        <div className="campaign-detail-header-container">
          <div className="campaign-detail-header-container-top">
            <GetString
              text={campaginDetails?.data?.campaignName ?? ''}
              fontSize="16px"
              fontStyle="semibold"
              fontColor="#595959"
            />

            {campaginDetails?.data?.status && (
              <GetStatus
                text={
                  !_.isNull(campaginDetails?.data?.botId)
                    ? 'Active'
                    : campaginDetails?.data?.status
                }
                bgColor={
                  getColor(
                    !_.isNull(campaginDetails?.data?.botId)
                      ? 'Active'
                      : campaginDetails?.data?.status
                  ).bgColor
                }
                fontColor={
                  getColor(
                    !_.isNull(campaginDetails?.data?.botId)
                      ? 'Active'
                      : campaginDetails?.data?.status
                  ).fontColor
                }
              />
            )}
            {campaginDetails?.data?.isCTWAEnabled && (
              <img
                src={SHARED_SVGS?.CampaignFacebook}
                alt="CampaignFaceBook"
                width={20}
                height={20}
              />
            )}
          </div>
          <GetString
            text={`Created on ${
              campaginDetails?.data?.createdDate
                ? moment(campaginDetails?.data?.createdDate).format(
                    'Do MMM, YYYY'
                  )
                : '-'
            }`}
            fontSize="12px"
            fontColor="#595959"
          />
        </div>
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
            isTourActive &&
              activeTourStepIndex === 9 &&
              dispatch(updateActiveTourTooltipIndex(activeTourStepIndex + 1));
          }}
          endIcon={<img src={SHARED_SVGS.DownArrowBlue} />}
          className="tour-campaign-action-button-selector"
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
            {actionButtonOptions.options.map((option, index) => (
              <GetString
                key={index}
                text={option.text}
                Icon={option.icon}
                onClick={() => {
                  option.onClick();
                  setOpenAction(false);
                  if (isTourActive) {
                    if (index === 0 && activeTourStepIndex === 10) {
                      dispatch(
                        updateActiveTourTooltipIndex(activeTourStepIndex + 1)
                      );
                      const checklistItemId = tourDataFromFirebase?.find(
                        (item) => item?.order === activeChecklistItemIndex
                      )?.id;
                      checklistItemId && updateTourProgress(checklistItemId);
                      dispatch(updateShowChecklistCompletionModal(3));
                    }
                  } else {
                    index === 0 &&
                      updateTourItemsThroughNormalFlow(
                        false,
                        tourDataFromFirebase,
                        9
                      );
                  }
                }}
                fontColor={option.text === 'Delete' ? '#DD360C' : '#262626'}
                className={`campaign-analytics-card-header-action-btn-option ${
                  index === 0 ? 'tour-campaign-publish-button' : ''
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
