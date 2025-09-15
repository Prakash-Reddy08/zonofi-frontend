import React from 'react';
import './grow-dashboard-customer-card.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { ALL_ROUTES, LoadingSpinner, SHARED_SVGS } from '@zonofi/shared';
import {
  CustomerFunnelGroups,
  CustomerGroupMember,
} from '@zonofi/seller-rtk-store';
import { Draggable } from '@hello-pangea/dnd';
import { useNavigate } from 'react-router-dom';
import { GrowDashboardCustomerConversation } from '../grow-dashboard-customer-conversation/grow-dashboard-customer-conversation';
import { CustomerCardKebabMenu } from '../components/customer-card-kebab-menu/customer-card-kebab-menu';
import {
  GroupCustomerMetadata,
  RemainingFunnelGroups,
} from '../hooks/use-grow-dashboard-view';

interface GrowDashboardCustomerCardProps {
  data: CustomerGroupMember;
  index: number;
  groupsData?: CustomerFunnelGroups[];
  remainingFunnelGroups?: RemainingFunnelGroups[];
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
}

export const GrowDashboardCustomerCard: React.FC<
  GrowDashboardCustomerCardProps
> = ({
  data,
  index,
  groupsData,
  remainingFunnelGroups,
  groupCustomerMetadata,
  groupId,
  isAutomatedGroup = false,
  onMoveCustomerToDifferentGroup,
}) => {
  const draggableId = data.id || data.customerId;
  const navigate = useNavigate();

  const goToDetails = () => {
    navigate(
      `${ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.path}?id=${data?.customerId}`
    );
  };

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
              border: snapshot.isDragging
                ? '2px solid #32A7E8'
                : '1px solid #D9D9D9',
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
                    variant={AvatarSizeVariants.LARGE}
                  />
                  <div className="grow-dashboard-customer-card-top-channel-details-left-name primary-font-semibold">
                    {data?.name || ''}
                  </div>
                </div>
                {!isAutomatedGroup && (
                  <CustomerCardKebabMenu
                    currentGroupId={groupId}
                    groupsData={groupsData || []}
                    remainingFunnelGroups={remainingFunnelGroups || []}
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
                  />
                )}
              </div>
            </div>
            <div
              className="grow-dashboard-customer-card-bottom"
              onClick={goToDetails}
            >
              {data?.conversations?.data?.map(
                (conversation, conversationIndex) => {
                  return (
                    <>
                      <GrowDashboardCustomerConversation
                        key={conversationIndex}
                        gist={conversation?.lastMessage || ''}
                        status={conversation?.metadata?.status || ''}
                        tags={conversation?.metadata?.tags || []}
                        assignedTo={conversation?.metadata?.assignedTo || []}
                        lastMessagedAt={conversation?.lastMessageAt || ''}
                      />
                      {conversationIndex !==
                        data?.conversations?.data?.length - 1 && (
                        <div className="grow-dashboard-customer-card-bottom-divider" />
                      )}
                    </>
                  );
                }
              )}
              {Boolean(
                groupCustomerMetadata?.[groupId || ''][data.id]?.nextCursor
                  ?.lastMessageAt
              ) &&
              !groupCustomerMetadata?.[groupId || ''][data.id]
                ?.isFetchingNew ? (
                <div className="grow-dashboard-customer-card-bottom-show-more">
                  <img src={SHARED_SVGS.ArrowDownBlue} width={12} alt="" />
                  Show More
                </div>
              ) : groupCustomerMetadata?.[groupId || ''][data.id]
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
