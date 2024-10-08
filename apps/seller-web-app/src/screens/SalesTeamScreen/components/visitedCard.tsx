import React, { useContext } from 'react';
import { Avatar, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Button } from '@mui/material';

interface VisitedCarsProps {
  name: string;
}

export const VisitedCard = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="visited-card">
      <div className="visited-card-user-avatar">
        <Avatar size={32} cfa={true} title="Nagarjuna Agri Tech Ltd" />
        <div className="visited-card-user-info">
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
              color: '#32A7E8',
              textTransform: 'capitalize',
              textDecoration: 'underline',
            }}
          >
            Nagarjuna Agri Tech Ltd
          </span>
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '12px',
              color: '#758195',
            }}
          >
            +91 63003 83896 • Nagole, HYD
          </span>
        </div>
      </div>
      <div style={{ border: '1px solid #EEEFF2', margin: '0 -16px' }} />
      <div className="visited-card-user-avatar">
        <img alt="order-add" src={SHARED_SVGS.OrderPlaced} />
        <div className="visited-card-user-info">
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '12px',
              color: '#151515',
            }}
          >
            {`05:42PM Order Placed`}
          </span>
          <span>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '12px',
                color: '#32A7E8',
                textDecoration: 'underline',
              }}
            >
              {`328238942834`}
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '12px',
                color: '#44546F',
              }}
            >
              {`  10 SKUs • ₹39,433`}
            </span>
          </span>
        </div>
      </div>
      <div
        style={{
          border: '1px solid #EEEFF2',
          margin: '0 -16px',
          marginLeft: '40px',
        }}
      />
      <div className="visited-card-loaction">
        <img
          alt="location"
          src={SHARED_SVGS.LocationCheckIn}
          height={'24px'}
          width={'24px'}
        />
        <div className="visited-card-location-detail">
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '12px',
              color: '#151515',
            }}
          >
            {`05:42PM Check In`}
          </span>
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '12px',
              color: '#44546F',
            }}
          >
            Civil Hospital, 4-150, near Kondapur, Sri Ram Nagar, Kondapur,
            Telangana 500084. Lat & Lon: 17.4624561, 78.3503435
          </span>
          <Button
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: 'white',
              padding: '4px 12px',
              maxWidth: 'fit-content',
              borderRadius: '8px',
              backgroundColor: '#32A7E8',
              boxShadow: 'none',
              textTransform: 'capitalize',
            }}
          >
            Save Location
          </Button>
        </div>
      </div>
    </div>
  );
};
