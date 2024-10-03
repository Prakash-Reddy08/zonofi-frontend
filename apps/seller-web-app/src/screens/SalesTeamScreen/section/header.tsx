import { ALL_ROUTES, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { SVGS } from '@zonofi/seller-components';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  return (
    <div className="sales-detail-screen-header">
      <img
        alt="back-btn"
        src={SVGS.BackArrowLT}
        height={'20px'}
        width={'12px'}
        style={{ cursor: 'pointer' }}
        onClick={() => navigate(ALL_ROUTES.TEAM_INVITES_LIST.path)}
      />
      <span
        style={{ ...theme.fontConfig.bold, fontSize: '16px', color: '#414854' }}
      >
        Ojaswini Kurabar
      </span>

      <span>Status</span>
    </div>
  );
};
