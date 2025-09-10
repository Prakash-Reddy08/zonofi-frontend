import React from 'react';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import './grow-dashboard-init-view.scss';
import { ZoButton } from '@zonofi/zo-components';

export const GrowDashboardInitView: React.FC = () => {
  const handleClick = () => {
    alert('ZoButton clicked!');
  };

  return (
    <div className="growdashboardIntview">
      <div className="whatsAppCRM">
        <div className="image">
          <img src={SHARED_SVGS.GrowWhatsappCrmIcon} alt="" />
        </div>
        <div className="content">
          <span className="title primary-font-bold">
            Welcome to Grow — Your WhatsApp CRM
          </span>
          <span className="desc primary-font-semibold">
            Track leads, manage sales, and handle conversations — all in one
            place. Watch the demo or start the guided tour to learn in 90
            seconds.
          </span>
        </div>
      </div>
      <div className="defaultFunnelSec">
        <img className="bgImg" src={SHARED_PNGS.GrowDashboardInitViewBgImage} />
        <div className="setUpYourFunnel">
          <div className="dataSection">
            <span className="icon">
              <img src={SHARED_SVGS.SetupDefaultFunelIcon} alt="" />
            </span>
            <span className="title primary-font-bold">
              Setup you preferred default Funnel
            </span>
            <span className="desc">
              Track leads, manage sales, and handle conversations — all in one
              place. Watch the demo or start the guided tour to learn in 90
              seconds.
            </span>
            <span className="buttonSec">
              <ZoButton
                variant="primary"
                size="medium"
                shape="squared"
                label="Setup Funnel"
                startIcon={<img src={SHARED_SVGS.SettingsFunnelIcon} />}
                onClick={handleClick}
                className="font-semiBold"
                style={{ width: '144px', fontWeight: 500 }}
              />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
