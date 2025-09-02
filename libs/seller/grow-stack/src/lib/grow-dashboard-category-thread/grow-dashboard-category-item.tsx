import React from 'react';
import './grow-dashboard-category-item.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { Chips, SHARED_SVGS } from '@zonofi/shared';
import { CustomerGroupMember } from '@zonofi/seller-rtk-store';
interface GrowDashboardCategoryItemProps {
  data: CustomerGroupMember;
}
export const GrowDashboardCategoryItem: React.FC<
  GrowDashboardCategoryItemProps
> = ({ data }) => {
  return (
    <div className="grow-dashboard-category-item">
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
        {data?.conversations?.map((conversation) => {
          return (
            <div className="grow-dashboard-category-item-bottom-chat-item">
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
  );
};
