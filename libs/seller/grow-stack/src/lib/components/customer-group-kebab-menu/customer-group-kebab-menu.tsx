import React, { useState } from 'react';
import Popup from 'reactjs-popup';
import './customer-group-kebab-menu.scss';
import { GetCustomerGroupKebabMenuOptions } from '../../hooks/use-grow-dashboard-drawers';
import { SHARED_SVGS } from '@zonofi/shared';
import { PopupPosition } from 'reactjs-popup/dist/types';

interface Props {
  getKebabMenuOptions?: GetCustomerGroupKebabMenuOptions;
  groupId: string;
}

const CustomerGroupKebabMenu: React.FC<Props> = ({
  getKebabMenuOptions,
  groupId,
}) => {
  const [src, setSrc] = useState<string>(SHARED_SVGS.KebabMenu);
  const [isOpen, setIsOpen] = useState(false);
  const position = [
    'bottom left',
    'bottom right',
    'left top',
    'right bottom',
    'right top',
    'left bottom',
  ] as PopupPosition[];
  const parentRef = React.createRef<any>();
  return (
    <Popup
      trigger={
        <div
          className={`customer-group-kebab-trigger ${
            src === SHARED_SVGS.kebabMenuBlueIcon ? 'active' : ''
          } ${isOpen ? 'open' : ''}`}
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
      arrow={false}
      nested
      ref={parentRef}
      onOpen={() => {
        setIsOpen(true);
      }}
      onClose={() => {
        setIsOpen(false);
      }}
    >
      <div className="customer-group-kebab-menu">
        {getKebabMenuOptions?.(groupId).map((opt, i) =>
          opt.children ? (
            <Popup
              key={i}
              trigger={
                <div
                  className="customer-group-menu-item primary-font-regular seller-font-size-medium"
                  style={{ color: opt.fontColor || 'inherit' }}
                >
                  <img
                    src={opt.icon}
                    alt=""
                    className="customer-group-menu-icon"
                  />
                  <span>{opt.text}</span>
                  <img
                    src={SHARED_SVGS.LeftArrowIcon}
                    alt=""
                    width={20}
                    style={{ transform: 'rotate(180deg)', marginLeft: 'auto' }}
                  />
                </div>
              }
              position={['right top', 'left top']}
              on="hover"
              arrow={false}
              mouseLeaveDelay={100}
              mouseEnterDelay={0}
            >
              <div className="customer-group-submenu primary-font-regular seller-font-size-medium">
                <div className="customer-group-submenu-header primary-font-regular seller-font-size-medium">
                  {opt.text}
                </div>
                {opt.children.map((child, j) => (
                  <div
                    key={j}
                    className="customer-group-submenu-item primary-font-regular seller-font-size-medium"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      console.log('first click');
                      child.onClick();
                    }}
                  >
                    {child.text}
                    <div className="customer-group-submenu-item-subtext primary-font-regular seller-font-size-regular">
                      {child.subText}
                    </div>
                  </div>
                ))}
              </div>
            </Popup>
          ) : (
            <div
              key={i}
              className="customer-group-menu-item primary-font-regular seller-font-size-medium"
              onClick={() => {
                opt?.onClick?.();
                parentRef.current?.close();
              }}
              style={{ color: opt.fontColor || 'inherit' }}
            >
              <img src={opt.icon} alt="" className="customer-group-menu-icon" />
              <span>{opt.text}</span>
            </div>
          )
        )}
      </div>
    </Popup>
  );
};

export default CustomerGroupKebabMenu;
