import React from 'react';
import './check-in-info-modal.scss';
import { getCustomerAddress, useAppSelector } from '@zonofi/zono-money-store';
import { SVGS } from '../../assets';
import { useCurrentLocation } from '../../hooks';
import moment from 'moment';
import { CommonButton } from '../../components';

interface CheckInInfoModalProps {
  onCheckInPress: () => void;
}

export const CheckInInfoModal: React.FC<CheckInInfoModalProps> = ({
  onCheckInPress,
}) => {
  const { currentLocation } = useCurrentLocation(true);
  const customerAddress = useAppSelector(getCustomerAddress);

  const checkInInfo = [
    {
      key: 0,
      icon: SVGS.ZotokLoc,
      heading: 'Buyer Location',
      lines: [Object.values(customerAddress)?.join(', ')],
    },
    {
      key: 1,
      icon: SVGS.GpsLocation,
      heading: 'Your Location',
      lines: [
        currentLocation?.address || '',
        `Lat & Lon: ${currentLocation?.lat} & ${currentLocation?.lng}`,
      ],
    },
    {
      key: 2,
      icon: SVGS.CalendarSchedule,
      heading: 'Date & Time',
      lines: [moment().format('dddd, DD MMM YYYY - hh : mm : ss A')],
    },
  ];

  return (
    <div className="checkin-modal__container">
      <div className="checkin-modal__info">
        {checkInInfo.map((item) => (
          <div key={item.key} className="checkin-modal__info-section">
            <div className="checkin-modal__info-header">
              <img src={item.icon} className="checkin-modal__info-icon" />
              <span className="checkin-modal__info-heading font-semibold">
                {item.heading}
              </span>
            </div>

            <div className="checkin-modal__info-desc">
              {item.lines.map((line, lineIndex) => (
                <span
                  key={lineIndex}
                  className="checkin-modal__info-text font-regular"
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <CommonButton
        text={'Yes, Check-in'}
        onPress={onCheckInPress}
        buttonStyle="checkin-modal__confirm-btn"
        spinnerColor="white"
        spinnerStyle="checkin-modal__btn-spinner"
      />
    </div>
  );
};
