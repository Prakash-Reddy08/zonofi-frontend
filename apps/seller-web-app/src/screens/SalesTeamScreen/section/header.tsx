import { ALL_ROUTES, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { SVGS } from '@zonofi/seller-components';
import { useNavigate } from 'react-router-dom';
import { useSaleManagementTabs } from '../hooks/useSalesManagementTabs';
import { GetStatus } from '@zonofi/ui-components';

export const Header = () => {
  const { theme } = useContext(ThemeContext);
  const { salesManData, getStatus } = useSaleManagementTabs();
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
        {salesManData.name}
      </span>
      <GetStatus
        text={getStatus().text}
        bgColor={getStatus().bgColor}
        fontColor={getStatus().fontColor}
      />
    </div>
  );
};
