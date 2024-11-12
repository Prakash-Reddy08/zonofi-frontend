import React, { useRef } from 'react';
import { DateRangeCalendar } from '@zonofi/seller-design-system';
import { CustomPopUp, SHARED_SVGS } from '@zonofi/shared';

export interface CampaignDatePicker {
  popup: boolean;
  startDate: Date;
  endDate: Date;
  setPopup: (val: boolean) => void;
  setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
}

export const CampaignDatePicker: React.FC<CampaignDatePicker> = ({
  popup,
  startDate,
  endDate,
  setPopup,
  setDateSelectionRange,
}) => {
  const popupRef = useRef() as any;

  //console.log('startDate, endDate', startDate, endDate)

  return (
    <CustomPopUp
      open={popup}
      popupRef={popupRef}
      onOpen={() => setPopup(true)}
      onClose={() => setPopup(false)}
      icon={
        <img
          alt="calender-icon"
          src={SHARED_SVGS.CalendarIcon}
          height={'16px'}
          width={'16px'}
          className="sales-detail-screen-calender-icon"
          onClick={() => setPopup(!popup)}
        />
      }
      iconStyles={{}}
      event="click"
      arrow={false}
      position={['bottom center', 'bottom center']}
      content={
        <DateRangeCalendar
          closeDialog={() => {
            popupRef.current?.close();
          }}
          startDate={startDate}
          endDate={endDate}
          setDateSelectionRange={setDateSelectionRange}
        />
      }
    />
  );
};
