import React from 'react';
import './grow-dashboard-customer-card.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { ALL_ROUTES, LoadingSpinner, SHARED_SVGS } from '@zonofi/shared';
import {
  CustomerFunnelResponse,
  FunnelCustomerGroupMembers,
} from '@zonofi/seller-rtk-store';
import { Draggable } from '@hello-pangea/dnd';
import { useLocation, useNavigate } from 'react-router-dom';
import { GrowDashboardCustomerConversation } from '../grow-dashboard-customer-conversation/grow-dashboard-customer-conversation';
import { CustomerCardKebabMenu } from '../components/customer-card-kebab-menu/customer-card-kebab-menu';
import { GroupCustomerMetadata } from '../hooks/use-grow-dashboard-view';
import { camelCase, startCase } from 'lodash';

interface GrowDashboardCustomerCardProps {
  data: FunnelCustomerGroupMembers;
  index: number;
  groupCustomerMetadata?: GroupCustomerMetadata;
  groupId?: string;
  isAutomatedGroup?: boolean;
  onMoveCustomerToDifferentGroup?: ({
    sourceGroupId,
    destinationGroupId,
    customerId,
    toDifferentFunnel,
  }: {
    sourceGroupId: string;
    destinationGroupId: string;
    customerId: string;
    toDifferentFunnel?: boolean;
  }) => Promise<void>;
  fetchMoreConversations?: ({
    customerId,
    groupId,
    nextPageNo,
  }: {
    groupId: string;
    customerId: string;
    nextPageNo: number;
  }) => Promise<void>;
  currentFunnelId: string;
  funnelsData?: CustomerFunnelResponse['data']['funnels'];
}

export const GrowDashboardCustomerCard: React.FC<
  GrowDashboardCustomerCardProps
> = ({
  data,
  index,
  groupCustomerMetadata,
  groupId,
  isAutomatedGroup = false,
  onMoveCustomerToDifferentGroup,
  fetchMoreConversations,
  currentFunnelId,
  funnelsData,
}) => {
  const draggableId = data.id || data.customerId;
  const navigate = useNavigate();

  const location = useLocation();
  const lastPath = location?.pathname.split('/').filter(Boolean).pop();

  const goToDetails = () => {
    navigate(
      `${ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.method(lastPath)}?id=${
        data?.customerId
      }`
    );
  };

  console.log('data?.conversations?.data?.length', data?.conversations?.data);

  return (
    <Draggable
      draggableId={draggableId}
      index={index}
      isDragDisabled={isAutomatedGroup}
    >
      {(provided, snapshot) => {
        const baseStyle = provided.draggableProps.style || {};
        const baseTransform = baseStyle.transform || '';

        const customTransform = snapshot.isDragging
          ? `${baseTransform} rotate(2deg)`
          : baseTransform;
        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            className="grow-dashboard-customer-card"
            style={{
              ...provided.draggableProps.style,
              transform: customTransform,
              ...(snapshot.isDragging ? { border: '2px solid #32A7E8' } : {}),
            }}
          >
            {!isAutomatedGroup && (
              <div className="grow-dashboard-customer-card-drag-handle">
                <img
                  src={SHARED_SVGS.DragHandleBlack}
                  alt=""
                  {...provided.dragHandleProps}
                />
              </div>
            )}
            <div className="grow-dashboard-customer-card-top">
              <div className="grow-dashboard-customer-card-top-channel-details">
                <div
                  className="grow-dashboard-customer-card-top-channel-details-left"
                  onClick={goToDetails}
                >
                  <ZoAvatar
                    title={data?.name || ''}
                    variant={AvatarSizeVariants.MEDIUM}
                  />
                  <div className="font-14-bold-tertiary grow-dashboard-customer-card-top-channel-details-left-name seller-font-size-regular">
                    {startCase(camelCase(data?.name)) || ''}
                  </div>
                </div>
                {!isAutomatedGroup && (
                  <CustomerCardKebabMenu
                    currentGroupId={groupId}
                    onMoveCustomerToDifferentGroup={(
                      destinationGroupId,
                      toDifferentFunnel
                    ) => {
                      onMoveCustomerToDifferentGroup?.({
                        sourceGroupId: groupId || '',
                        destinationGroupId,
                        customerId: data.customerId,
                        toDifferentFunnel,
                      });
                    }}
                    currentFunnelId={currentFunnelId}
                    funnelsData={funnelsData}
                  />
                )}
              </div>
            </div>
            <div
              className={`grow-dashboard-customer-card-bottom ${
                data?.conversations?.data?.length === 0 ||
                data?.conversations?.data === undefined
                  ? 'no-data'
                  : ''
              }`}
              onClick={goToDetails}
            >
              {data?.conversations?.data?.map(
                (conversation, conversationIndex) => {
                  const isLast =
                    conversationIndex === data?.conversations?.data?.length - 1;
                  const metadata =
                    groupCustomerMetadata?.[groupId || '']?.[data.customerId];
                  const showDivider =
                    !isLast ||
                    metadata?.currentPageNo !==
                      metadata?.conversationTotalPages;
                  return (
                    <>
                      <GrowDashboardCustomerConversation
                        key={conversationIndex}
                        gist={
                          conversation?.summary ||
                          conversation?.lastMessage ||
                          ''
                        }
                        status={
                          conversation?.status ||
                          conversation?.metadata?.status ||
                          ''
                        }
                        tags={conversation?.metadata?.tags || []}
                        assignedTo={conversation?.metadata?.assignedTo || []}
                        lastMessagedAt={conversation?.lastMessageAt || ''}
                      />
                      {showDivider && (
                        <div className="grow-dashboard-customer-card-bottom-divider" />
                      )}
                    </>
                  );
                }
              )}
              {groupCustomerMetadata?.[groupId || ''][data.customerId]
                ?.conversationTotalPages !==
                groupCustomerMetadata?.[groupId || ''][data.customerId]
                  ?.currentPageNo &&
              !groupCustomerMetadata?.[groupId || ''][data.customerId]
                ?.isFetchingNew ? (
                <div
                  className="grow-dashboard-customer-card-bottom-show-more seller-font-size-regular primary-font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    fetchMoreConversations?.({
                      customerId: data.customerId,
                      groupId: groupId || '',
                      nextPageNo:
                        (groupCustomerMetadata?.[groupId || ''][data.customerId]
                          ?.currentPageNo || 0) + 1,
                    });
                  }}
                >
                  <img src={SHARED_SVGS.ArrowDownBlue} width={20} alt="" />
                  Show More
                </div>
              ) : groupCustomerMetadata?.[groupId || ''][data.customerId]
                  ?.isFetchingNew ? (
                <div className="grow-dashboard-customer-card-bottom-loading">
                  <LoadingSpinner size={'small'} color="#32A7E8" />
                </div>
              ) : null}
            </div>
          </div>
        );
      }}
    </Draggable>
  );
};
