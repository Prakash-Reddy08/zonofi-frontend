import { Button, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { DateRangePicker, RangeKeyDict } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file
import './ReportsDateRangeSelector.scss';

export const ReportsDateRangeSelector: React.FC<{
  dateRange: {
    startDate: Date;
    endDate: Date;
    key: string;
  };
  setDateRange: (val: any) => any;
}> = ({ dateRange, setDateRange }) => {
  const { theme } = useContext(ThemeContext);

  const ref = useRef(undefined) as any;
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, right: 0 });
  const [isVisible, setIsVisible] = useState(true);

  const openSearch = () => {
    if (ref && ref?.current) {
      const rect = ref.current.getBoundingClientRect();
      const imageBottom = rect.bottom + 30;
      const isVisible = imageBottom < window.innerHeight;
      setIsVisible(isVisible);
      setPosition({ top: rect.top, right: rect.right });
    }
    setOpen(true);
  };

  return (
    <div className="company-home-date-range-root">
      <div
        onClick={openSearch}
        ref={ref}
        className="company-home-date-range-btn"
        style={{
          ...theme.fontConfig.regular,
        }}
      >
        {`${dateRange?.startDate?.toDateString()} - ${dateRange?.endDate?.toDateString()}`}
      </div>
      <Modal
        show={open}
        onHide={() => setOpen(false)}
        fullscreen
        centered
        style={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 99,
        }}
      >
        <div
          className={`company-home-date-range-popup`}
          style={{
            ...theme.fontConfig.regular,
            top: isVisible ? position.top + 50 : 'initial',
            bottom: isVisible
              ? 'initial'
              : window.innerHeight - position.top + 5,
            right: window.innerWidth - position.right,
          }}
        >
          <DateRangePicker
            onChange={(item) => {
              setDateRange({
                startDate: item?.selection?.startDate,
                endDate: item?.selection?.endDate,
                key: item?.selection?.key,
              });
            }}
            showMonthAndYearPickers={false}
            ranges={[dateRange]}
            direction="horizontal"
            moveRangeOnFirstSelection={false}
            months={1}
            showDateDisplay={false}
            fixedHeight={true}
            rangeColors={[
              theme.enableEdit
                ? colors.venetianRed.color
                : colors.steelBlue.color,
            ]}
            showPreview={false}
            color={theme.primary}
          />
        </div>
      </Modal>
    </div>
  );
};
