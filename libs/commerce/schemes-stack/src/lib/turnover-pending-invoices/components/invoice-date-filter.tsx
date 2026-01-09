import React, { useState, useEffect } from 'react';
import moment from 'moment';
import { ZoDatePicker } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  dispatch,
  updateCalendarInputItem,
  updateAppliedFilters,
  getAppliedFilters,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import dayjs from 'dayjs';
import './invoice-date-filter.scss';

interface InvoiceDateFilterProps {
  onApply?: () => void;
  onClear?: () => void;
}

export const InvoiceDateFilter: React.FC<InvoiceDateFilterProps> = ({
  onApply,
  onClear,
}) => {
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [fromDate, setFromDate] = useState<dayjs.Dayjs | null>(null);
  const [toDate, setToDate] = useState<dayjs.Dayjs | null>(null);

  // Load existing invoice date filter from applied filters
  useEffect(() => {
    const invoiceDateFilter =
      appliedFilters?.calendarInputItem?.['invoiceDateRange'];
    if (invoiceDateFilter) {
      try {
        const dateRange = JSON.parse(invoiceDateFilter);
        if (dateRange.startDate) {
          setFromDate(dayjs(dateRange.startDate));
        }
        if (dateRange.endDate) {
          setToDate(dayjs(dateRange.endDate));
        }
      } catch (e) {
        // Invalid format, ignore
      }
    }
  }, []);

  // Auto-save to store when dates change (without closing modal)
  useEffect(() => {
    if (fromDate && toDate) {
      const dateRange = {
        startDate: fromDate.format('YYYY-MM-DD'),
        endDate: toDate.format('YYYY-MM-DD'),
      };
      dispatch(
        updateCalendarInputItem({
          key: 'invoiceDateRange',
          value: JSON.stringify(dateRange),
        })
      );
    }
  }, [fromDate, toDate]);

  // Add style to document head to override z-index globally
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .MuiPickersPopper-root,
      .MuiPopper-root {
        z-index: 1500001 !important;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="invoice-date-filter">
      <div
        className="invoice-date-filter-inputs"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="invoice-date-filter-input">
          <ZoDatePicker
            label="From Date"
            title=""
            placeholder="Select"
            value={fromDate}
            onChange={(val) => setFromDate(val)}
            hideLabelWhenValueOrOpen={true}
            endAdornment={
              <img
                src={SHARED_SVGS.CalendarIcon}
                alt="Calendar"
                style={{ width: 16, height: 16, cursor: 'pointer' }}
              />
            }
            height={46}
            dateFeildStyleProps={{
              width: '100%',
            }}
            inputFieldProps={{
              fontSize: '12px',
              color: fromDate ? '#262626' : '#8C8C8C',
            }}
          />
        </div>
        <div className="invoice-date-filter-input">
          <ZoDatePicker
            label="To Date"
            title=""
            placeholder="Select"
            value={toDate}
            onChange={(val) => setToDate(val)}
            hideLabelWhenValueOrOpen={true}
            endAdornment={
              <img
                src={SHARED_SVGS.CalendarIcon}
                alt="Calendar"
                style={{ width: 16, height: 16, cursor: 'pointer' }}
              />
            }
            height={46}
            dateFeildStyleProps={{
              width: '100%',
            }}
            inputFieldProps={{
              fontSize: '12px',
              color: toDate ? '#262626' : '#8C8C8C',
            }}
          />
        </div>
      </div>
    </div>
  );
};
