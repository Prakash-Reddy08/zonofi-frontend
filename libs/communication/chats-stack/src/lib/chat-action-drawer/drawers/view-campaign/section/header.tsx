import { Button, Skeleton } from '@mui/material';
import {
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import { GetStatus, GetString } from '@zonofi/zo-components';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useHeader } from '../hooks/useHeader';
import {
  CampaignDetails,
  PublishStatus,
  dispatch,
  getCurrentChannel,
  getCurrentChannelId,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { ChatActionType } from '@zonofi/common';
import { CustomerSegmentDrawer } from '@zonofi/seller-design-system';

interface CampaignDetailsHeaderProps {
  campaginDetails: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
  onPublish: () => void;
  onRefresh: () => void;
  showClose?: boolean;
}

export const CampaignDetailHeader: React.FC<CampaignDetailsHeaderProps> = ({
  campaginDetails,
  onPublish,
  onRefresh,
  showClose = false,
}) => {
  const navigate = useNavigate();
  const {
    actionButtonOptions,
    openAction,
    getColor,
    setOpenAction,
    segmentDrawerType,
    setSegmentDrawerType,
  } = useHeader({
    onPublish,
    isPublished: campaginDetails?.data?.status
      ? campaginDetails?.data?.status === PublishStatus?.PUBLISHED
      : false,
  });

  const channel = useAppSelector(getCurrentChannel);
  const customerIdObj = [{ id: channel?.customerId }];

  function refreshCustomerScreen(): void {
    throw new Error('Function not implemented.');
  }

  return (
    <div className="view-campaign-detail-header">
      <div className="view-campaign-detail-header-back-btn">
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
          }}
        >
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <GetString
              text={campaginDetails?.data?.campaignName ?? '<not-available>'}
              fontSize="14px"
              fontStyle="semibold"
              fontColor="#595959"
              style={globalStyles.mR4}
            />
            {campaginDetails?.data?.status && (
              <GetStatus
                text={campaginDetails?.data?.status}
                bgColor={getColor(campaginDetails?.data?.status).bgColor}
                fontColor={getColor(campaginDetails?.data?.status).fontColor}
              />
            )}
          </div>

          <GetString
            text={`Published on: ${
              campaginDetails?.data?.publishedDate
                ? moment(campaginDetails?.data?.publishedDate).format(
                    'DD MMM YYYY'
                  )
                : ''
            } | ${campaginDetails?.data?.customerCount ?? 0} Customers | ${
              campaginDetails?.data?.productCount ?? 0
            } Products`}
            fontSize="10px"
            fontStyle="semibold"
            fontColor="#8C8C8C"
          />
        </div>
      </div>

      <div
        className="view-campaign-analytics-card-header-action-btn"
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
            style={{ marginRight: '12px' }}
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
          onClick={() => setOpenAction(!openAction)}
          endIcon={<img src={SHARED_SVGS.DownArrowBlue} />}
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
                className="view-campaign-analytics-card-header-action-btn-option"
              />
            ))}
          </div>
        )}
        {segmentDrawerType && (
          <CustomerSegmentDrawer
            isOpen={segmentDrawerType !== null}
            onClose={() => setSegmentDrawerType(null)}
            type={segmentDrawerType}
            selectedCustomers={customerIdObj}
            refreshCustomerScreen={refreshCustomerScreen}
          />
        )}
        {showClose && (
          <div className="pn-header__right">
            <div
              onClick={() => {
                dispatch(
                  updateChatActionDrawer({
                    open: false,
                    type: ChatActionType.NONE,
                    suggestions: [],
                    tab: 0,
                    customerId: '',
                    timetoken: '',
                  })
                );
              }}
              style={{ cursor: 'pointer' }}
            >
              <Icon
                type={'antdesign'}
                name={'close'}
                size={24}
                style={{ ...globalStyles.mL8, marginRight: -10 }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
