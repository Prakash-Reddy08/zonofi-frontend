import {
  CampaignDetails,
  getActiveTourTooltipIndex,
  getIsTourActive,
  useAppSelector,
  getUserData,
  getWorkspaceId,
  useGetIsUserPermitted,
  AdSource,
  Product,
} from '@zonofi/seller-rtk-store';
import {
  Chips,
  ChipsListItem,
  globalStyles,
  Hoverable,
  SHARED_PNGS,
  SHARED_SVGS,
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import { Skeleton } from '@mui/material';
import moment from 'moment';
import React, { useState } from 'react';
import _ from 'lodash';
import { getStatusTag } from '../../create-campaigns/views/bot-list';
import { titleTruncate } from '@zonofi/common';
import Popup from 'reactjs-popup';
import { ViewTemplateDrawer } from './view-template-drawer';

interface CampaignInformationProps {
  campaginDetails: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
  isRefreshing: boolean;
  getCampaignFrequencyText: () => string;
  productsData: Product[];
}

export const CampaignInformation: React.FC<CampaignInformationProps> = ({
  campaginDetails,
  isRefreshing,
  getCampaignFrequencyText,
  productsData,
}) => {
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [openDrawer, setOpenDrawer] = useState(false);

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
      {campaginDetails?.data?.template?.name && (
        <div className="campaign-detail-info-desc">
          <GetString
            text={'Template Name'}
            fontStyle="semibold"
            fontSize="12px"
            fontColor="#8C8C8C"
          />
          {isRefreshing ? (
            <Skeleton width={50} />
          ) : (
            <Hoverable>
              {(hovered) => (
                <GetString
                  text={titleTruncate(
                    campaginDetails?.data?.template?.name ?? '-',
                    30
                  )}
                  fontSize={'14px'}
                  onClick={() => {
                    if (_.isNull(campaginDetails?.data?.botId)) {
                      setOpenDrawer(true);
                    }
                  }}
                  style={{
                    cursor: _.isNull(campaginDetails?.data?.botId)
                      ? 'pointer'
                      : 'default',
                    ...(hovered
                      ? {
                          color: '#32A7E8',
                          textDecoration: 'underline',
                          textDecorationColor: '#32A7E8',
                        }
                      : {}),
                  }}
                />
              )}
            </Hoverable>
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
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              gap: '6px',
            }}
          >
            {!_.isNull(campaginDetails?.data?.adSource) ? (
              campaginDetails?.data?.adSource === 'CTWA' ||
              campaginDetails?.data?.adSource === 'METALEADGEN' ? (
                <Popup
                  trigger={
                    <img
                      style={{ width: 20, height: 20, cursor: 'pointer' }}
                      src={SHARED_SVGS.MetaIcon}
                      alt="campaignFacebook"
                    />
                  }
                  on={['hover']}
                  closeOnEscape
                  arrow={false}
                  arrowStyle={{ display: 'none' }}
                  position={['bottom left', 'top left']}
                >
                  <div className="campaign-ctwa-container-details">
                    <span className="campaign-ctwa-container-details-header primary-font-regular">
                      CTWA Enabled
                    </span>
                    <div className="campaign-ctwa-container-details-ad">
                      <span className="campaign-ctwa-container-details-ad-title primary-font-regular">
                        Ad Id
                      </span>
                      <span className="campaign-ctwa-container-details-add-value primary-font-regular">
                        {campaginDetails?.data?.adId ?? '-'}
                      </span>
                    </div>
                    <div className="campaign-ctwa-container-details-ad">
                      <span className="campaign-ctwa-container-details-ad-title primary-font-regular">
                        Post Id
                      </span>
                      <span className="campaign-ctwa-container-details-add-value primary-font-regular">
                        {campaginDetails?.data?.postId ?? '-'}
                      </span>
                    </div>
                  </div>
                </Popup>
              ) : (
                <img
                  src={SHARED_PNGS.IndiaMartIcon}
                  style={{ width: 20, height: 20 }}
                />
              )
            ) : campaginDetails?.data?.audienceType === 'static' ? (
              <img
                src={SHARED_SVGS.Standard}
                style={{ width: 20, height: 20 }}
              />
            ) : campaginDetails?.data?.audienceType === 'dynamic_algo' ||
              campaginDetails?.data?.audienceType === 'dynamic_rule' ? (
              <img
                src={SHARED_SVGS.Bysegments}
                style={{ width: 20, height: 20 }}
              />
            ) : (
              <div />
            )}

            <GetString
              text={
                !_.isNull(campaginDetails?.data?.eventTriggers)
                  ? 'Event'
                  : !_.isNull(campaginDetails?.data?.adSource)
                    ? (campaginDetails?.data?.adSource ?? '')
                    : campaginDetails?.data?.audienceType === 'static'
                      ? 'Standard'
                      : campaginDetails?.data?.audienceType === 'dynamic'
                        ? 'Segments'
                        : campaginDetails?.data?.audienceType === 'dynamic_rule'
                          ? 'Dynamic Rule'
                          : campaginDetails?.data?.audienceType ===
                              'dynamic_algo'
                            ? 'Dynamic Algo'
                            : ''
              }
            />
          </div>
        )}
      </div>

      {!campaginDetails?.data?.isCTWAEnabled &&
        ![AdSource.CTWA, AdSource.INDIAMART].includes(
          campaginDetails?.data?.adSource!
        ) &&
        (campaginDetails?.data?.startDate ||
          campaginDetails?.data?.schedules?.[0]?.startDate) && (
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
                    ).format('DD MMM, hh:mm A')} ${
                      (campaginDetails?.data?.schedules?.[0]?.endDate ??
                      campaginDetails?.data?.endDate)
                        ? `- ${moment(
                            moment
                              .utc(
                                campaginDetails?.data?.schedules?.[0]?.endDate
                              )
                              .tz('Asia/Kolkata')
                              .toDate(),
                            'DD-MM-YYYY HH:mm:ss'
                          ).format('DD MMM, hh:mm A')}`
                        : ''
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
            text="Assigned To"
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
          text="Assigned bot"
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

      <ViewTemplateDrawer
        drawerOpen={openDrawer}
        onClose={() => {
          setOpenDrawer(false);
        }}
        data={{
          data: campaginDetails?.data,
          isLoading: campaginDetails?.isLoading,
        }}
        productsData={productsData}
      />
    </div>
  );
};
