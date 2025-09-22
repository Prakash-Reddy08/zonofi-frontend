import React, { useRef, useState } from 'react';
import './customer-card-kebab-menu.scss';
import Popup from 'reactjs-popup';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
import { CustomerFunnelGroups } from '@zonofi/seller-rtk-store';
import { RemainingFunnelGroups } from '../../hooks/use-grow-dashboard-view';
import { PopupPosition } from 'reactjs-popup/dist/types';
interface CustomerCardSubMenuProps {
  type: 'funnel' | 'group';
  groupsData: CustomerFunnelGroups[];
  remainingFunnelGroups: RemainingFunnelGroups[];
  onMoveCustomerToDifferentGroup: (
    destinationGroupId: string,
    toDifferentFunnel?: boolean
  ) => void;
  currentGroupId?: string;
}

const CustomerCardSubMenu: React.FC<CustomerCardSubMenuProps> = ({
  type,
  groupsData,
  remainingFunnelGroups,
  onMoveCustomerToDifferentGroup,
  currentGroupId,
}) => {
  const [searchKey, setSearchKey] = useState('');

  if (type === 'funnel') {
    return (
      <div className="customer-card-submenu funnel-submenu">
        {remainingFunnelGroups
          .filter((i) => i.type !== 'conversation')
          .map((data) => {
            return (
              <React.Fragment key={data.funnelId}>
                <div className="customer-card-submenu-header seller-font-size-regular primary-font-regular">
                  Move To {data.funnelName}
                </div>
                {data.groups
                  .filter((item) => item.group_type === 'manual')
                  ?.map((item) => {
                    return (
                      <div
                        key={`${data.funnelId}-${item.id}`}
                        className="customer-card-submenu-item"
                        onClick={() => {
                          onMoveCustomerToDifferentGroup(item.id, true);
                        }}
                      >
                        <span className="icon">{item.icon}</span>
                        <div className="customer-card-submenu-item-right">
                          <span className="label primary-font-regular seller-font-size-medium">
                            {item.name}
                          </span>
                          <span className="count primary-font-regular seller-font-size-regular">
                            Customers: {item.stats.total_customers}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </React.Fragment>
            );
          })}
      </div>
    );
  }

  return (
    <div className="customer-card-submenu group-submenu">
      <div className="customer-card-submenu-header seller-font-size-regular primary-font-regular">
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
          value: searchKey,
          onChange: (e) => {
            setSearchKey(e.target.value);
          },
        }}
        containerStyles={{
          marginInline: '8px',
        }}
      />
      {groupsData
        ?.filter(
          (i) =>
            i.name.toLowerCase().includes(searchKey.toLowerCase()) &&
            i.group_type === 'manual' &&
            i.id !== currentGroupId
        )
        ?.map((item) => (
          <div
            key={item.id}
            className="customer-card-submenu-item"
            onClick={() => onMoveCustomerToDifferentGroup(item.id)}
          >
            <span className="icon">{item.icon}</span>
            <div className="customer-card-submenu-item-right">
              <span className="label primary-font-regular seller-font-size-medium">
                {item.name}
              </span>
              <span className="count primary-font-regular seller-font-size-regular">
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
  onMoveCustomerToDifferentGroup: (
    destinationGroupId: string,
    toDifferentFunnel?: boolean
  ) => void;
  currentGroupId?: string;
}

export const CustomerCardKebabMenu: React.FC<CustomerCardKebabMenuProps> = ({
  groupsData,
  remainingFunnelGroups,
  onMoveCustomerToDifferentGroup,
  currentGroupId,
}) => {
  const parentPopup = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<string>(SHARED_SVGS.KebabMenu);
  const position = [
    'bottom left',
    'bottom right',
    'top right',
    'top left',
    'left top',
    'right bottom',
    'right top',
    'left bottom',
  ] as PopupPosition[];
  const subMenuPositions = [
    'right top',
    'left top',
    'right bottom',
    'left bottom',
    'bottom left',
    'bottom right',
    'top left',
    'top right',
  ] as PopupPosition[];
  return (
    <div className="customer-card-kebab-container" ref={parentPopup}>
      <Popup
        trigger={
          <div
            className={`customer-card-kebab-trigger ${
              src === SHARED_SVGS.kebabMenuBlueIcon ? 'active' : ''
            }`}
            onMouseEnter={() => {
              setSrc(SHARED_SVGS.kebabMenuBlueIcon);
            }}
            onMouseLeave={() => {
              setSrc(SHARED_SVGS.KebabMenu);
            }}
          >
            <img src={src} alt="" width={20} height={20} />
          </div>
        }
        position={position}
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
                <div className="customer-card-menu-item-left primary-font-regular seller-font-size-medium">
                  <img src={SHARED_SVGS.Move} alt="" />
                  <span>Move to Funnel</span>
                </div>
                <img
                  src={SHARED_SVGS.LeftArrowIcon}
                  alt=""
                  width={20}
                  style={{ transform: 'rotate(180deg)' }}
                />
              </div>
            }
            position={subMenuPositions}
            arrow={false}
            on="hover"
            closeOnDocumentClick
          >
            <CustomerCardSubMenu
              type="funnel"
              groupsData={groupsData}
              remainingFunnelGroups={remainingFunnelGroups}
              onMoveCustomerToDifferentGroup={onMoveCustomerToDifferentGroup}
              currentGroupId={currentGroupId}
            />
          </Popup>
          <Popup
            trigger={
              <div className="customer-card-menu-item primary-font-regular">
                <div className="customer-card-menu-item-left primary-font-regular seller-font-size-medium">
                  <img src={SHARED_SVGS.Move} alt="" />
                  <span>Move to Group</span>
                </div>
                <img
                  src={SHARED_SVGS.LeftArrowIcon}
                  alt=""
                  width={20}
                  style={{ transform: 'rotate(180deg)' }}
                />
              </div>
            }
            position={subMenuPositions}
            arrow={false}
            on="hover"
            closeOnDocumentClick
          >
            <CustomerCardSubMenu
              type="group"
              groupsData={groupsData}
              remainingFunnelGroups={remainingFunnelGroups}
              onMoveCustomerToDifferentGroup={onMoveCustomerToDifferentGroup}
              currentGroupId={currentGroupId}
            />
          </Popup>
        </div>
      </Popup>
    </div>
  );
};
