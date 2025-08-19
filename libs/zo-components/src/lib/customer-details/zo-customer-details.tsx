import React, { useRef, useEffect, useState } from 'react';
import { Box, Typography, Stack, IconButton, Tooltip } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import BlockIcon from '@mui/icons-material/Block'; // For WhatsApp disabled
import { ZoAvatar, AvatarSizeVariants } from '../avatar/zo-avatar';
import './zo-customer-details.scss';
import { CustomBeacon, SHARED_SVGS } from '@zonofi/shared';
import {
  getActiveTourTooltipIndex,
  getIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export interface CustomerDetails {
  id: string;
  companyName: JSX.Element | string;
  customerName: string;
  mobileNumber?: string;
  address?: string;
  invitationNotSent?: boolean;
  invitationSent?: boolean;
  newEntry?: boolean;
  isLocked: boolean;
}

interface ZoCustomerDetailsProps {
  customer: CustomerDetails;
  onClick?: () => void;
  index?: number;
  wrapperStyles?: React.CSSProperties;
}

function capitalizeWords(text: string): string {
  if (!text) return '';
  return text
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export const ZoCustomerDetails: React.FC<ZoCustomerDetailsProps> = ({
  customer,
  onClick,
  index = 0,
  wrapperStyles,
}) => {
  const companyNameRef = useRef<HTMLDivElement | null>(null);
  const [isOverflowed, setIsOverflowed] = useState(false);

  const customerNameRef = useRef<HTMLDivElement>(null);
  const [isCustomerNameEllipsed, setIsCustomerNameEllipsed] = useState(false);

  const isTourActive = useAppSelector(getIsTourActive);
  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);

  useEffect(() => {
    const el = companyNameRef.current;
    if (el) {
      setIsOverflowed(el.scrollWidth > el.clientWidth);
    }
  }, [customer.companyName]);

  useEffect(() => {
    if (customerNameRef.current) {
      const isEllipsed =
        customerNameRef.current.scrollWidth >
        customerNameRef.current.clientWidth;
      setIsCustomerNameEllipsed(isEllipsed);
    }
  }, [customer.customerName]);

  const handleAvatarOrNameClick = (event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent other click handlers on the parent from triggering
    if (onClick) onClick();
  };

  const companyNameContent =
    typeof customer.companyName === 'string'
      ? capitalizeWords(customer.companyName)
      : customer.companyName;

  const companyNameElement = (
    <div
      className="company_name"
      onClick={handleAvatarOrNameClick}
      style={{ cursor: 'pointer' }}
      ref={companyNameRef}
    >
      {companyNameContent}
    </div>
  );

  return (
    <div className="customer-details_sec font-regular" style={wrapperStyles}>
      <div
        className="customer_informaion"
        onClick={handleAvatarOrNameClick}
        style={{ cursor: 'pointer' }}
      >
        <span
          className="avatar_icon"
          onClick={handleAvatarOrNameClick}
          style={{ cursor: 'pointer' }}
        >
          {/* <ZoAvatar title={customer.companyName} shape="round" variant={AvatarSizeVariants.LARGE} /> */}
          <ZoAvatar
            title={
              typeof customer.companyName === 'string'
                ? customer.companyName
                : 'Default Title'
            }
            shape="round"
            variant={AvatarSizeVariants.LARGE}
          />
        </span>
        <div className="custmerdata">
          <div className="top_sec">
            {/* <div
                className="company_name"
                onClick={handleAvatarOrNameClick}
                style={{ cursor: 'pointer' }}
              >
                {typeof customer.companyName === 'string'
                  ? capitalizeWords(customer.companyName)
                  : customer.companyName}
              </div> */}

            {isOverflowed ? (
              <Tooltip
                title={companyNameContent}
                componentsProps={{
                  tooltip: {
                    sx: {
                      fontSize: '12px',
                      padding: '5px 10px',
                    },
                  },
                }}
              >
                {companyNameElement}
              </Tooltip>
            ) : (
              companyNameElement
            )}

            <div className="icon_section">
              <span
                title={customer.isLocked ? 'Locked' : 'Unlocked'}
                className={`status-wrapper ${
                  customer.isLocked ? 'locked' : 'unlocked'
                }`}
              >
                <span className="icon">
                  <img
                    src={
                      customer.isLocked
                        ? SHARED_SVGS.LockIconNew
                        : SHARED_SVGS.UnLockIconNew
                    }
                    alt={customer.isLocked ? 'Locked' : 'Unlocked'}
                  />
                </span>
              </span>
              {/* {customer.invitationNotSent && (
                <span title={'WhatsApp Disabled'}>
                  <span className="icon">
                    <img
                      src={SHARED_SVGS.WhatsAppDisableIcon}
                      alt={'WhatsApp Disabled'}
                    />
                  </span>
                </span>
              )} */}
              {/* {customer.invitationNotSent && (
                <span className="notsent">Not Sent</span>
              )}
              {customer.invitationSent && (
                <span className="invitesent">invite</span>
              )} */}
              {customer.newEntry && (
                <span className="new-entry">New Entry</span>
              )}
            </div>
          </div>
          <div className="bottom_sec">
            {/* <div className="customer_name">{customer.customerName}</div> */}
            {customer.customerName &&
              customer.customerName.length > 0 &&
              (isCustomerNameEllipsed ? (
                <Tooltip
                  title={customer.customerName}
                  componentsProps={{
                    tooltip: {
                      sx: {
                        fontSize: '14px',
                        padding: '8px 12px',
                      },
                    },
                  }}
                >
                  <div className="customer_name" ref={customerNameRef}>
                    {customer.customerName}
                  </div>
                </Tooltip>
              ) : (
                <div className="customer_name" ref={customerNameRef}>
                  {customer.customerName}
                </div>
              ))}
            {customer.mobileNumber && customer?.customerName?.length > 0 && (
              <div className="pointer">•</div>
            )}
            {customer.mobileNumber && customer?.customerName?.length > 0 && (
              <div className="mobile">{customer.mobileNumber}</div>
            )}
          </div>
        </div>
      </div>
      {isTourActive && activeTourTooltipIndex === 1 && index === 0 && (
        <CustomBeacon style={{ top: '25%', left: '78%' }} />
      )}
    </div>
  );
};
