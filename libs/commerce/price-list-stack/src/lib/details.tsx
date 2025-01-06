import React, { useContext } from 'react';
import './list.scss';
import { SHARED_SVGS, Strings, ThemeContext, colors } from '@zonofi/shared';
import { Skeleton } from '@mui/material';
import moment from 'moment';
interface DetailsProps {
  name: string;
  code: string;
  startDate?: string;
  endDate?: string;
  isLoading?: boolean;
}

export const Details = (props: DetailsProps) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { name, code, endDate, startDate, isLoading = false } = props;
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
                fontSize: '12px',
                color: '#2C3E5D',
              }}
            >
              Name
            </span>
            {isLoading ? (
              <Skeleton animation="wave" width={'100%'} height={'24px'} />
            ) : (
              <span
                style={{
                  ...theme.fontConfig.regular,
                  textTransform: 'capitalize',
                  fontSize: '14px',
                  color: '#091E42',
                }}
              >
                {name}
              </span>
            )}
          </div>
          <div className="head-subHead">
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '12px',
                color: '#2C3E5D',
              }}
            >
              Code
            </span>
            {isLoading ? (
              <Skeleton animation="wave" width={'100%'} height={'24px'} />
            ) : (
              <span
                style={{
                  ...theme.fontConfig.regular,
                  textTransform: 'uppercase',
                  fontSize: '14px',
                  color: '#091E42',
                }}
              >
                {code}
              </span>
            )}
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
                fontSize: '12px',
                color: '#2C3E5D',
              }}
            >
              Start Date
            </span>
            {isLoading ? (
              <Skeleton animation="wave" width={'100%'} height={'24px'} />
            ) : (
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
                    color: '#091E42',
                  }}
                >
                  {startDate
                    ? moment(startDate, 'YYYY-MM-DD').format('DD-MM-YYYY')
                    : '-'}
                </span>
              </div>
            )}
          </div>
          <div className="head-subHead">
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '12px',
                color: '#2C3E5D',
              }}
            >
              End Date
            </span>
            {isLoading ? (
              <Skeleton animation="wave" width={'100%'} height={'24px'} />
            ) : (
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
                    color: '#091E42',
                  }}
                >
                  {endDate
                    ? moment(endDate, 'YYYY-MM-DD').format('DD-MM-YYYY')
                    : '-'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
