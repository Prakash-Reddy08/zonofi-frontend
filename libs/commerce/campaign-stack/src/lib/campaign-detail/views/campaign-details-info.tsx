import {
  CampaignDetails,
  getActiveTourTooltipIndex,
  getIsTourActive,
  useAppSelector,
  getUserData,
  getWorkspaceId,
  useGetIsUserPermitted,
  AdSource,
} from '@zonofi/seller-rtk-store';
import { Chips, ChipsListItem, globalStyles } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import { Skeleton } from '@mui/material';
import moment from 'moment';
import React from 'react';
import _ from 'lodash';
import { getStatusTag } from '../../create-campaigns/views/bot-list';

interface CampaignInformationProps {
  campaginDetails: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
  isRefreshing: boolean;
  getCampaignFrequencyText: () => string;
}

export const CampaignInformation: React.FC<CampaignInformationProps> = ({
  campaginDetails,
  isRefreshing,
  getCampaignFrequencyText,
}) => {
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);

  const teamMemberChips: ChipsListItem[] =
    campaginDetails?.data?.teamMembers &&
    campaginDetails?.data?.teamMembers.length > 0
      ? campaginDetails?.data?.teamMembers?.map((item) => ({
          backgroundColor: '#F5F5F5',
          color: '#000',
          text: item?.memberName,
        }))
      : [
          {
            backgroundColor: 'transparent',
            color: '#000',
            text: 'N.A',
          },
        ];
  return (
    <div className="campaign-detail-info">
      {!campaginDetails?.data?.isCTWAEnabled &&
        ![AdSource.CTWA, AdSource.INDIAMART].includes(
          campaginDetails?.data?.adSource!
        ) && (
          <div className="campaign-detail-info-desc">
            <GetString
              text={
                campaginDetails?.data?.scheduleScope === 'CAMPAIGN'
                  ? 'Schedule From - To'
                  : 'Scheduled'
              }
              fontStyle="semibold"
              fontSize="12px"
              fontColor="#8C8C8C"
            />
            {isRefreshing ? (
              <Skeleton width={50} />
            ) : campaginDetails?.data?.scheduleScope === 'CAMPAIGN' ? (
              campaginDetails?.data?.startDate ||
              campaginDetails?.data?.schedules?.[0]?.startDate ? (
                <>
                  <GetString
                    text={`${moment(
                      moment
                        .utc(
                          campaginDetails?.data?.schedules?.[0]?.startDate ??
                            campaginDetails?.data?.startDate
                        )
                        .tz('Asia/Kolkata')
                        .toDate(),
                      'DD-MM-YYYY HH:mm:ss'
                    ).format('DD MMM, hh:mm A')} - ${
                      (campaginDetails?.data?.schedules?.[0]?.endDate ??
                      campaginDetails?.data?.endDate)
                        ? moment(
                            moment
                              .utc(
                                campaginDetails?.data?.schedules?.[0]?.endDate
                              )
                              .tz('Asia/Kolkata')
                              .toDate(),
                            'DD-MM-YYYY HH:mm:ss'
                          ).format('DD MMM, hh:mm A')
                        : 'NA'
                    }`}
                  />
                  {campaginDetails?.data?.schedules?.[0]?.endDate && (
                    <GetString
                      text={getCampaignFrequencyText()}
                      fontStyle="semibold"
                      fontSize="12px"
                      fontColor="#8C8C8C"
                    />
                  )}
                </>
              ) : (
                <GetString text="-" />
              )
            ) : (
              <GetString text="At Individual Customer" />
            )}
          </div>
        )}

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
              !_.isNull(campaginDetails?.data?.eventTriggers)
                ? 'Event'
                : !_.isNull(campaginDetails?.data?.adSource)
                  ? campaginDetails?.data?.adSource
                  : campaginDetails?.data?.audienceType === 'static'
                    ? 'Standard'
                    : campaginDetails?.data?.audienceType === 'dynamic'
                      ? 'Segments'
                      : campaginDetails?.data?.audienceType === 'dynamic_rule'
                        ? 'Dynamic Rule'
                        : campaginDetails?.data?.audienceType === 'dynamic_algo'
                          ? 'Dynamic Algo'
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
            <Chips tags={teamMemberChips} limit={2} fontSize="14px" />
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
          text="Bot Name"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        {isRefreshing ? (
          <Skeleton width={50} />
        ) : campaginDetails?.data?.botDetails?.name &&
          !_.isNull(campaginDetails?.data?.botDetails?.name) &&
          !_.isEmpty(campaginDetails?.data?.botDetails?.name) ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <GetString
              text={campaginDetails?.data?.botDetails?.name || '-'}
              style={{ ...globalStyles.mR4 }}
            />

            {campaginDetails?.data?.botDetails?.name &&
              !_.isEmpty(campaginDetails?.data?.botDetails?.name) &&
              getStatusTag(
                campaginDetails?.data?.botDetails?.isEnabled ?? false
              )}
          </div>
        ) : (
          <GetString text="-" />
        )}
      </div>
    </div>
  );
};
