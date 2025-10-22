import {
  CampaignDetails,
  getActiveTourTooltipIndex,
  getIsTourActive,
  useAppSelector,
  getUserData,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { globalStyles } from '@zonofi/shared';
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
  isRefreshing: boolean;
}

export const CampaignInformation: React.FC<CampaignInformationProps> = ({
  campaginDetails,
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
          text="Audience Type"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={150} />
        ) : (
          <GetString
            text={
              campaginDetails?.data?.isCTWAEnabled
                ? campaginDetails?.data?.adSource ?? ''
                : campaginDetails?.data?.audienceType === 'static'
                ? 'Standard'
                : campaginDetails?.data?.audienceType === 'dynamic'
                ? 'Segments'
                : ''
            }
          />
        )}
      </div>
      {campaginDetails?.data?.isCTWAEnabled && (
        <>
          <div className="campaign-detail-info-desc">
            <GetString
              text="Ad ID"
              fontStyle="semibold"
              fontSize="12px"
              fontColor="#8C8C8C"
            />
            {isRefreshing ? (
              <Skeleton width={150} />
            ) : (
              <GetString text={campaginDetails?.data?.adId ?? '-'} />
            )}
          </div>
          <div className="campaign-detail-info-desc">
            <GetString
              text="Post ID"
              fontStyle="semibold"
              fontSize="12px"
              fontColor="#8C8C8C"
            />
            {isRefreshing ? (
              <Skeleton width={150} />
            ) : (
              <GetString text={campaginDetails?.data?.postId ?? '-'} />
            )}
          </div>
        </>
      )}

      <>
        <div className="campaign-detail-info-desc">
          <GetString
            text="Assign To"
            fontStyle="semibold"
            fontSize="12px"
            fontColor="#8C8C8C"
          />
          {isRefreshing ? (
            <Skeleton width={150} />
          ) : (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <GetString text={'-'} />
            </div>
          )}
        </div>
      </>

      {/* <div className="campaign-detail-info-desc">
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
      </div> */}

      {/* <div className="campaign-detail-info-desc">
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
      </div> */}

      <div className="campaign-detail-info-desc">
        <GetString
          text="Recent Publish date"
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
      <div className="campaign-detail-info-desc">
        <GetString
          text="Team Member"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={50} />
        ) : campaginDetails?.data?.startDate ? (
          <GetString
            text={campaginDetails?.data?.teamMembers?.[0]?.memberName || '-'}
          />
        ) : (
          <GetString text="-" />
        )}
      </div>

      <div className="campaign-detail-info-desc">
        <GetString
          text="Schedule From - To"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={50} />
        ) : campaginDetails?.data?.startDate ? (
          <GetString
            text={`${moment(
              moment
                .utc(campaginDetails?.data?.schedule?.startDate)
                .tz('Asia/Kolkata')
                .toDate(),
              'DD-MM-YYYY HH:mm:ss'
            ).format('DD MMM, hh:mm A')} - ${
              campaginDetails?.data?.schedule?.endDate
                ? moment(
                    moment
                      .utc(campaginDetails?.data?.schedule?.endDate)
                      .tz('Asia/Kolkata')
                      .toDate(),
                    'DD-MM-YYYY HH:mm:ss'
                  ).format('DD MMM, hh:mm A')
                : 'NA'
            }`}
          />
        ) : (
          <GetString text="-" />
        )}
      </div>
    </div>
  );
};
