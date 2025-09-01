import React from 'react';
import './grow-dashboard-category-item.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { FilterCustomerData } from '../grow-dashboard-views/model';
import { SHARED_SVGS } from '@zonofi/shared';
interface GrowDashboardCategoryItemProps {
  data?: FilterCustomerData;
}
export const GrowDashboardCategoryItem: React.FC<
  GrowDashboardCategoryItemProps
> = ({ data }) => {
  return (
    <div className="grow-dashboard-category-item">
      <div className="grow-dashboard-category-item-top">
        <div className="grow-dashboard-category-item-top-channel-details">
          <ZoAvatar
            title={data?.customerName || 'sadfasdf'}
            variant={AvatarSizeVariants.SMALL}
          />
          <div className="grow-dashboard-category-item-top-channel-details-name primary-font-semibold">
            {data?.customerName || 'sadfasdf'}
          </div>
        </div>
      </div>
      <div className="grow-dashboard-category-item-bottom">
        <div className="grow-dashboard-category-item-bottom-chat-item">
          <img src={SHARED_SVGS.ChatGrey} alt="" />
          <div className="grow-dashboard-category-item-bottom-chat-item-right">
            <div className="grow-dashboard-category-item-bottom-chat-item-right-top primary-font-regular">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Laboriosam non sint, ducimus saepe delectus pariatur animi
              assumenda mollitia. Nobis aspernatur nam suscipit voluptates
              obcaecati voluptatibus sed quos saepe veritatis. Dolore.
            </div>
            <div className="grow-dashboard-category-item-bottom-chat-item-right-middle">
              4m
            </div>
            <div className="grow-dashboard-category-item-bottom-chat-item-right-bottom">
              Urgent
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
