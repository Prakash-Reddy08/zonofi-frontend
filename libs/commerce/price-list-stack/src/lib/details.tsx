import React, { useContext } from 'react';
import './list.scss';
import { SHARED_SVGS, Strings, ThemeContext, colors } from '@zonofi/shared';
interface DetailsProps {
  name: string;
  code: string;
  startDate?: string;
  endDate?: string;
}

export const Details = (props: DetailsProps) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { name, code, endDate, startDate } = props;
  return (
    <div className="details-section">
      <div className="detail-con">
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: `${colors.raisinBlack.secondary}`,
          }}
        >
          {Strings.DETAILS}
        </span>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div className="head-subHead">
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              Name
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              {name}
            </span>
          </div>
          <div className="head-subHead">
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              Code
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              {code}
            </span>
          </div>
        </div>
      </div>
      <div className="detail-con">
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '16px',
            color: `${colors.raisinBlack.secondary}`,
          }}
        >
          Scheduled price list
        </span>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div className="head-subHead">
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              Start Date
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <img
                alt="calender-icon"
                src={SHARED_SVGS.CalendarIcon}
                width={'16px'}
                height={'16px'}
              />
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '14px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                {startDate ? startDate : '-'}
              </span>
            </div>
          </div>
          <div className="head-subHead">
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              End Date
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <img
                alt="calender-icon"
                src={SHARED_SVGS.CalendarIcon}
                width={'16px'}
                height={'16px'}
              />
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '14px',
                  color: `${colors.raisinBlack.secondary}`,
                }}
              >
                {endDate ? endDate : '-'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
