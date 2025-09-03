import React from 'react';
import './grow-dashboard-category-item.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { Chips, SHARED_SVGS } from '@zonofi/shared';
import { CustomerGroupMember } from '@zonofi/seller-rtk-store';
import { Draggable } from '@hello-pangea/dnd';

interface GrowDashboardCategoryItemProps {
  data: CustomerGroupMember;
  index: number;
  groupId: string;
}

export const GrowDashboardCategoryItem: React.FC<
  GrowDashboardCategoryItemProps
> = ({ data, index, groupId }) => {
  const draggableId = `${groupId}-${data.id || index}`;

  return (
    <Draggable draggableId={draggableId} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="grow-dashboard-category-item"
          style={{
            ...provided.draggableProps.style,
            opacity: snapshot.isDragging ? 0.8 : 1,
            transform: snapshot.isDragging
              ? `${provided.draggableProps.style?.transform} rotate(5deg)`
              : provided.draggableProps.style?.transform,
            boxShadow: snapshot.isDragging
              ? '0 8px 16px rgba(0,0,0,0.15)'
              : 'none',
            transition: snapshot.isDragging ? 'none' : 'all 0.2s ease',
          }}
        >
          <div className="grow-dashboard-category-item-top">
            <div className="grow-dashboard-category-item-top-channel-details">
              <ZoAvatar
                title={data?.companyName || ''}
                variant={AvatarSizeVariants.SMALL}
              />
              <div className="grow-dashboard-category-item-top-channel-details-name primary-font-semibold">
                {data?.companyName || ''}
              </div>
            </div>
          </div>
          <div className="grow-dashboard-category-item-bottom">
            {data?.conversations?.map((conversation, conversationIndex) => {
              return (
                <div
                  key={conversationIndex}
                  className="grow-dashboard-category-item-bottom-chat-item"
                >
                  <img src={SHARED_SVGS.ChatGrey} alt="" />
                  <div className="grow-dashboard-category-item-bottom-chat-item-right">
                    <div className="grow-dashboard-category-item-bottom-chat-item-right-top primary-font-regular">
                      {conversation?.summary ||
                        'lorem ipsum dolor sit amet  asdkjfsklda flkasdjf sdjfkljklj'}
                    </div>
                    <div className="grow-dashboard-category-item-bottom-chat-item-right-middle">
                      {conversation?.status}
                    </div>
                    <div className="grow-dashboard-category-item-bottom-chat-item-right-bottom">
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
      )}
    </Draggable>
  );
};
