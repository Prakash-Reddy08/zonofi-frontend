import React from 'react';
import './grow-dashboard-customer-card.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { ALL_ROUTES, Chips, SHARED_SVGS } from '@zonofi/shared';
import { CustomerGroupMember } from '@zonofi/seller-rtk-store';
import { Draggable } from '@hello-pangea/dnd';
import { useNavigate } from 'react-router-dom';

interface GrowDashboardCustomerCardProps {
  data: CustomerGroupMember;
  index: number;
}

export const GrowDashboardCustomerCard: React.FC<
  GrowDashboardCustomerCardProps
> = ({ data, index }) => {
  const draggableId = data.id;
  const navigate = useNavigate();

  const goToDetails = () => {
    navigate(
      `${ALL_ROUTES.GROW_DASHBOARD_CUSTOMER_DETAILS.path}?id=${data?.customerId}`
    );
  };

  return (
    <Draggable draggableId={draggableId} index={index}>
      {(provided, snapshot) => {
        const baseStyle = provided.draggableProps.style || {};
        const baseTransform = baseStyle.transform || '';

        const customTransform = snapshot.isDragging
          ? `${baseTransform} rotate(-2deg)`
          : baseTransform;
        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            className="grow-dashboard-customer-card"
            onClick={goToDetails}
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
                <ZoAvatar
                  title={data?.companyName || ''}
                  variant={AvatarSizeVariants.SMALL}
                />
                <div className="grow-dashboard-customer-card-top-channel-details-name primary-font-semibold">
                  {data?.companyName || ''}
                </div>
              </div>
            </div>
            <div className="grow-dashboard-customer-card-bottom">
              {data?.conversations?.map((conversation, conversationIndex) => {
                return (
                  <div
                    key={conversationIndex}
                    className="grow-dashboard-customer-card-bottom-chat-item"
                  >
                    <img src={SHARED_SVGS.ChatGrey} alt="" />
                    <div className="grow-dashboard-customer-card-bottom-chat-item-right">
                      <div className="grow-dashboard-customer-card-bottom-chat-item-right-top primary-font-regular">
                        {conversation?.summary ||
                          'lorem ipsum dolor sit amet  asdkjfsklda flkasdjf sdjfkljklj'}
                      </div>
                      <div className="grow-dashboard-customer-card-bottom-chat-item-right-middle">
                        {conversation?.status}
                      </div>
                      <div className="grow-dashboard-customer-card-bottom-chat-item-right-bottom">
                        <Chips
                          tags={conversation?.metadata?.tags?.map((tag) => ({
                            text: tag,
                          }))}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    </Draggable>
  );
};
