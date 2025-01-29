import React from 'react';
import './phone-list.scss';
import RadiatingDot from './radiating-dot';

interface PhoneListProps {
  phones: any[];
}

const PhoneList: React.FC<PhoneListProps> = ({ phones }) => {
  return (
    <div className="phone-list">
      {phones.map((phone) => (
        <div key={phone?.id} className="phone-item">
          <div className="phone-avatar">
            {phone?.avatar ? (
              <img src={phone?.avatar} alt={phone?.name} />
            ) : (
              <div className="avatar-placeholder">
                {phone?.name?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="phone-info">
            <h3>{phone?.name}</h3>
            <p className="phone-number">{phone?.phoneNumber}</p>
            <p className="status">
            <RadiatingDot isActive={phone?.isActive} size="small" /> {phone?.isActive ? 'Active now' : `Last seen ${phone?.lastSeen}`}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PhoneList