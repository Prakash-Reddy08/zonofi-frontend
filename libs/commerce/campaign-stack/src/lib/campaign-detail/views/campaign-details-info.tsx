import {
  CampaignDetails,
  dispatch,
  getActiveTourTooltipIndex,
  getIsTourActive,
  updateActiveTourTooltipIndex,
  useAppSelector,
  getUserData,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  SHARED_SVGS,
  globalStyles,
  TexWithTruncate,
  CustomBeacon,
  // finService
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import { Skeleton } from '@mui/material';
import moment from 'moment';
import React from 'react';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';

interface CampaignInformationProps {
  campaginDetails: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
  onCampaignEdit: () => void;
  isRefreshing: boolean;
}

export const CampaignInformation: React.FC<CampaignInformationProps> = ({
  campaginDetails,
  onCampaignEdit,
  isRefreshing,
}) => {
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  return (
    <div className="campaign-detail-info">
      <div className="campaign-detail-info-desc">
        <GetString
          text="Campaign Name"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={150} />
        ) : (
          <TexWithTruncate
            title={campaginDetails?.data?.campaignName ?? '-'}
            truncateValue={20}
          />
        )}
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Type"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={150} />
        ) : (
          <GetString
            text={
              campaginDetails?.data?.type
                ? campaginDetails?.data?.type
                    .toLowerCase()
                    .replace(/(^\w|\s\w)/g, (match) => match.toUpperCase())
                : '-'
            }
          />
        )}
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="View"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={150} />
        ) : (
          <GetString
            text={
              campaginDetails?.data?.productView
                ? campaginDetails?.data?.productView === 'LIST'
                  ? 'One Frame'
                  : campaginDetails?.data?.productView === 'CUSTOM'
                  ? 'Custom'
                  : 'Carousel'
                : '-'
            }
          />
        )}
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Customers"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={50} />
        ) : (
          <GetString
            text={campaginDetails?.data?.customerCount?.toString() ?? '-'}
          />
        )}
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Products"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={50} />
        ) : (
          <GetString
            text={campaginDetails?.data?.productCount?.toString() ?? '-'}
          />
        )}
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Created Date"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={100} />
        ) : (
          <GetString
            text={
              campaginDetails?.data?.createdDate
                ? moment(campaginDetails?.data?.createdDate).format(
                    'Do MMM, YYYY'
                  )
                : '-'
            }
          />
        )}
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Published Date"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={100} />
        ) : (
          <GetString
            text={
              campaginDetails?.data?.publishedDate
                ? moment(campaginDetails?.data?.publishedDate).format(
                    'Do MMM, YYYY'
                  )
                : '-'
            }
          />
        )}
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Updated Date"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={150} />
        ) : (
          <GetString
            text={
              campaginDetails?.data?.updatedDate
                ? moment(campaginDetails?.data?.updatedDate).format(
                    'Do MMM, YYYY'
                  )
                : '-'
            }
          />
        )}
      </div>
      {!isRefreshing && isUserPermittedToEditCampaign && (
        <div
          className="campaign-detail-info-edit tour-campaign-edit-button"
          onClick={() => {
            onCampaignEdit();
            // finService.trackEvent('campaign-view-edit', {
            //   user_id: userData?.id,
            //   email: userData?.email,
            //   name: userData?.firstName + ' ' + userData?.lastName,
            //   sellerWorkspaceId: workspaceId,
            // });
            dispatch(updateActiveTourTooltipIndex(activeTourTooltipIndex + 1));
          }}
        >
          <CustomSvg
            svg={SHARED_SVGS.EditIconComponent}
            colors={{
              fill: '#32A7E8',
            }}
          />
          <GetString
            text="Edit"
            fontStyle="semibold"
            fontSize="14px"
            fontColor="#32A7E8"
            style={globalStyles.mL2}
          />
          {isTourActive && activeTourTooltipIndex === 7 && (
            <CustomBeacon style={{ top: '50%', left: '-10%' }} />
          )}
        </div>
      )}
    </div>
  );
};
