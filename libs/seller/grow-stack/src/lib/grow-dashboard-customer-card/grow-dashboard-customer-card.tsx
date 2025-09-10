import React from 'react';
import './grow-dashboard-customer-card.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { ALL_ROUTES } from '@zonofi/shared';
import {
  CustomerFunnelGroups,
  CustomerFunnelResponse,
  FunnelGroupCustomers,
} from '@zonofi/seller-rtk-store';
import { Draggable } from '@hello-pangea/dnd';
import { useNavigate } from 'react-router-dom';
import { GrowDashboardCustomerConversation } from '../grow-dashboard-customer-conversation/grow-dashboard-customer-conversation';
import { CustomerCardKebabMenu } from '../components/customer-card-kebab-menu/customer-card-kebab-menu';
import { RemainingFunnelGroups } from '../hooks/use-grow-dashboard-view';

interface GrowDashboardCustomerCardProps {
  data: FunnelGroupCustomers;
  index: number;
  groupsData?: CustomerFunnelGroups[];
  remainingFunnelGroups?: RemainingFunnelGroups[];
}

export const GrowDashboardCustomerCard: React.FC<
  GrowDashboardCustomerCardProps
> = ({ data, index, groupsData, remainingFunnelGroups }) => {
  const draggableId = data.id;
  const navigate = useNavigate();

  const goToDetails = () => {
    navigate(
      `${ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.path}?id=${data?.id}`
    );
  };

  return (
    <Draggable draggableId={draggableId} index={index}>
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
            // onClick={goToDetails}
            style={{
              ...provided.draggableProps.style,
              transform: customTransform,
              border: snapshot.isDragging
                ? '2px solid #32A7E8'
                : '1px solid #D9D9D9',
            }}
          >
            <div
              className="grow-dashboard-customer-card-top"
              {...provided.dragHandleProps}
            >
              <div className="grow-dashboard-customer-card-top-channel-details">
                <div className="grow-dashboard-customer-card-top-channel-details-left">
                  <ZoAvatar
                    title={data?.name || ''}
                    variant={AvatarSizeVariants.LARGE}
                  />
                  <div className="grow-dashboard-customer-card-top-channel-details-left-name primary-font-semibold">
                    {data?.name || ''}
                  </div>
                </div>
                <CustomerCardKebabMenu
                  groupsData={groupsData || []}
                  remainingFunnelGroups={remainingFunnelGroups || []}
                />
              </div>
            </div>
            <div className="grow-dashboard-customer-card-bottom">
              {data?.conversations?.map((conversation, conversationIndex) => {
                return (
                  <GrowDashboardCustomerConversation
                    key={conversationIndex}
                    gist={conversation?.gist || ''}
                    status={conversation?.status || ''}
                    tags={conversation?.tags || []}
                    createdAt={conversation?.created_at || ''}
                    customerName={conversation?.team_member_name || ''}
                  />
                );
              })}
            </div>
          </div>
        );
      }}
    </Draggable>
  );
};
