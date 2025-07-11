import React from 'react';
import './phone-list.scss';
import RadiatingDot from './radiating-dot';
import { useAppSelector, getWaConfigId } from '@zonofi/seller-rtk-store';

interface PhoneListProps {
  phones: any[];
  onSelect: (id: string) => void;
  waConfigId: string;
}

const PhoneList: React.FC<PhoneListProps> = ({
  phones,
  onSelect,
  waConfigId,
}) => {
  console.log(phones?.map((phone) => phone?.lastSeen));

  return (
    <div className="phone-list">
      {phones
        .filter((phone) => phone?.id)
        .map((phone) => (
          <div
            onClick={() => {
              (phone?.name || phone?.isActive) && onSelect(phone?.id);
            }}
            style={{
              backgroundColor: !phone?.name ? '#f0f0f0a8' : '',
              ...(phone?.isActive && { cursor: 'pointer' }),
            }}
            key={phone?.id}
            className={`phone-item${
              phone?.id === waConfigId ? '-selected' : ''
            }`}
          >
            <div className="phone-avatar-container">
              <div className="phone-avatar">
                {phone?.avatar ? (
                  <img src={phone?.avatar} alt={phone?.name} />
                ) : (
                  <div className="avatar-placeholder">
                    {phone?.name ? phone?.name?.charAt(0).toUpperCase() : 'NA'}
                  </div>
                )}
              </div>
              <p className="status-indicator">
                <RadiatingDot isActive={phone?.isActive} size="small" />
              </p>
            </div>
            <div className="phone-info">
              <h3>{phone?.name || 'NA'}</h3>
              <p className="phone-number">
                {phone?.phoneNumber?.length === 12
                  ? `+${phone.phoneNumber.slice(
                      0,
                      2
                    )} ${phone.phoneNumber.slice(
                      2,
                      7
                    )} ${phone.phoneNumber.slice(7)}`
                  : phone?.phoneNumber}
              </p>
              {phone?.isActive && (
                <p className="status">
                  {/* <RadiatingDot isActive={phone?.isActive} size="small" />{' '} */}
                  Active now
                </p>
              )}
            </div>
          </div>
        ))}
    </div>
  );
};

export default PhoneList;
