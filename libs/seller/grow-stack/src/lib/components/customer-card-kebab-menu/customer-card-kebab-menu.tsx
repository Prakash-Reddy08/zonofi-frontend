import React, { useState } from 'react';
import './customer-card-kebab-menu.scss';
import Popup from 'reactjs-popup';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
import { CustomerFunnelGroups } from '@zonofi/seller-rtk-store';
import { RemainingFunnelGroups } from '../../hooks/use-grow-dashboard-view';
interface CustomerCardSubMenuProps {
  type: 'funnel' | 'group';
  groupsData: CustomerFunnelGroups[];
  remainingFunnelGroups: RemainingFunnelGroups[];
}

const CustomerCardSubMenu: React.FC<CustomerCardSubMenuProps> = ({
  type,
  groupsData,
  remainingFunnelGroups,
}) => {
  if (type === 'funnel') {
    return (
      <div className="customer-card-submenu funnel-submenu">
        {remainingFunnelGroups.map((data) => {
          return (
            <>
              <div className="customer-card-submenu-header primary-font-semibold">
                Move To {data.funnelName}
              </div>
              {data.groups.map((item) => {
                return (
                  <div key={item.id} className="customer-card-submenu-item">
                    <span className="icon">{''}</span>
                    <div className="customer-card-submenu-item-right">
                      <span className="label primary-font-regular">
                        {item.name}
                      </span>
                      <span className="count primary-font-regular">
                        Customers: {item.stats.total_customers}
                      </span>
                    </div>
                  </div>
                );
              })}
            </>
          );
        })}
      </div>
    );
  }

  return (
    <div className="customer-card-submenu group-submenu">
      <div className="customer-card-submenu-header primary-font-regular">
        Move To
      </div>
      <ZoInputText
        name="search"
        placeholder="Search"
        onBlur={() => {}}
        inputFieldProps={{
          onClick: (e) => {
            e.stopPropagation();
          },
          value: '',
          onChange: (e) => {},
        }}
      />
      {groupsData.map((item) => (
        <div key={item.id} className="customer-card-submenu-item">
          <span className="icon">{''}</span>
          <div className="customer-card-submenu-item-right">
            <span className="label primary-font-regular">{item.name}</span>
            <span className="count primary-font-regular">
              Customers: {item.stats.total_customers}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

interface CustomerCardKebabMenuProps {
  groupsData: CustomerFunnelGroups[];
  remainingFunnelGroups: RemainingFunnelGroups[];
}
export const CustomerCardKebabMenu: React.FC<CustomerCardKebabMenuProps> = ({
  groupsData,
  remainingFunnelGroups,
}) => {
  return (
    <div className="customer-card-kebab-container">
      <Popup
        trigger={<button className="customer-card-kebab-button">⋮</button>}
        position="bottom left"
        on="click"
        closeOnDocumentClick
        arrow={false}
        nested
      >
        <div className="customer-card-menu">
          {/* Funnel Option */}
          <Popup
            trigger={
              <div className="customer-card-menu-item primary-font-regular">
                <img src={SHARED_SVGS.Move} alt="" />
                <span>Move to Funnel</span>
                <img
                  src={SHARED_SVGS.LeftArrowIcon}
                  alt=""
                  style={{ transform: 'rotate(180deg)' }}
                />
              </div>
            }
            position="right top"
            arrow={false}
            on="hover"
            closeOnDocumentClick
          >
            <CustomerCardSubMenu
              type="funnel"
              groupsData={groupsData}
              remainingFunnelGroups={remainingFunnelGroups}
            />
          </Popup>
          <Popup
            trigger={
              <div className="customer-card-menu-item primary-font-regular">
                <img src={SHARED_SVGS.Move} alt="" />
                <span>Move to Group</span>
                <img
                  src={SHARED_SVGS.LeftArrowIcon}
                  alt=""
                  style={{ transform: 'rotate(180deg)' }}
                />
              </div>
            }
            position="right top"
            arrow={false}
            on="hover"
            closeOnDocumentClick
          >
            <CustomerCardSubMenu
              type="group"
              groupsData={groupsData}
              remainingFunnelGroups={remainingFunnelGroups}
            />
          </Popup>
        </div>
      </Popup>
    </div>
  );
};
