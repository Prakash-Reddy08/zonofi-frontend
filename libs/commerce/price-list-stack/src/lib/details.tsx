import React, { useContext } from 'react';
import './list.scss';
import { Strings, ThemeContext, colors } from '@zonofi/shared';
const Details = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
                ...theme.fontConfig.regular,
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
              CFA and Customers HYD
            </span>
          </div>
          <div className="head-subHead">
            <span
              style={{
                ...theme.fontConfig.regular,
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
              ADT3847832232342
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
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              Start Date
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              12/05/2024
            </span>
          </div>
          <div className="head-subHead">
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              End Date
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: `${colors.raisinBlack.secondary}`,
              }}
            >
              12/05/2024
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
