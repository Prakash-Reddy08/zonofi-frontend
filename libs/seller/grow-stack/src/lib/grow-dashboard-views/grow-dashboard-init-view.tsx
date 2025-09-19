import React, { useEffect, useState } from 'react';
import { SHARED_PNGS, SHARED_SVGS, SHARED_LOTTIES } from '@zonofi/shared';
import './grow-dashboard-init-view.scss';
import { ZoButton } from '@zonofi/zo-components';
import { Player } from '@lottiefiles/react-lottie-player';
import { useInitialzeFunnelMutation } from '@zonofi/seller-rtk-store';
import GrowDashboardInitViewData from './grow-dashboard-init-view-data';
import { ZoToast } from '@zonofi/zo-components';

interface GrowDashboardInitViewProps {
  initalizeFunnels: () => void;
  initalizeFunnelsAPIResponse: ReturnType<typeof useInitialzeFunnelMutation>[1];
  fetchFunnelsData: () => void;
}
export const GrowDashboardInitView: React.FC<GrowDashboardInitViewProps> = ({
  initalizeFunnels,
  initalizeFunnelsAPIResponse,
  fetchFunnelsData,
}) => {
  const [openPopup, setOpenPopup] = useState(false);
  const [popupStep, setPopupStep] = useState<'funnels' | 'loading' | 'success'>(
    'funnels'
  );

  const [toastState, setToastState] = useState<{
    message: string;
    type: 'success' | 'failure' | undefined;
    isOpen: boolean;
  }>({
    message: '',
    type: 'success',
    isOpen: false,
  });

  const handleOpenPopup = () => {
    setOpenPopup(true);
    setPopupStep('funnels');
  };

  const handleClosePopup = () => {
    setOpenPopup(false);
    setPopupStep('funnels');
  };

  useEffect(() => {
    let timer: any;
    if (initalizeFunnelsAPIResponse.isLoading) {
      setPopupStep('loading');
    } else if (initalizeFunnelsAPIResponse.isSuccess) {
      timer = setTimeout(() => {
        setPopupStep('success');
        setToastState({
          message: 'Default ZoGrow board funnel sequence saved successfully!',
          type: 'success',
          isOpen: true,
        });
      }, 5000);
    } else if (initalizeFunnelsAPIResponse.isError) {
      setPopupStep('funnels');
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [initalizeFunnelsAPIResponse]);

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
        <GrowDashboardInitViewData />
        <div className="setUpYourFunnel">
          <div className="dataSection">
            <span className="icon">
              <img src={SHARED_SVGS.SetupDefaultFunelIcon} alt="" />
            </span>
            <span className="title primary-font-bold">
              Setup your preferred default Funnel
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
                onClick={handleOpenPopup}
                className="font-semiBold"
                style={{ width: '144px', fontWeight: 500 }}
              />
            </span>
          </div>
        </div>
      </div>
      {openPopup && (
        <div className="popup-overlay-funnel">
          <div className={`popup-content ${popupStep}`}>
            {popupStep === 'funnels' && (
              <>
                <button className="popup-close-btn" onClick={handleClosePopup}>
                  <img
                    src={SHARED_SVGS.CloseIconNew}
                    alt="Close popup"
                    width={20}
                    height={20}
                  />
                </button>
                <h2 className="popup-title">Setup Default Funnels</h2>
                <ul className="popup-list">
                  {[
                    {
                      title: 'Marketing',
                      desc: 'Manage prospects and leads who haven’t placed orders yet. This funnel can also include discussions with potential or irrelevant customers grouped for better tracking.',
                      icon: SHARED_SVGS.MarketingFunelIcon,
                      className: 'popup-marketing',
                    },
                    {
                      title: 'Sales',
                      desc: 'Organize your actual customers, who are automatically grouped as Active, To-be Inactive, or Dormant based on their ordering activity and defined rules.',
                      icon: SHARED_SVGS.SalesFunelIcon,
                      className: 'popup-sales',
                    },
                    {
                      title: 'Conversations',
                      desc: 'Track all customer conversations, from new to existing, including those at risk of being lost. Each customer’s interactions are grouped and refreshed daily in 24-hour periods.',
                      icon: SHARED_SVGS.ConversationsFunelIcon,
                      className: 'popup-conversations',
                    },
                  ].map((item, i) => (
                    <li key={i} className={`popup-list-item ${item.className}`}>
                      <div className="listItemSec">
                        <img
                          src={item.icon}
                          alt={`${item.title} icon`}
                          className="popup-icon"
                        />
                        <div className="popup-text">
                          <p className="popup-item-title primary-font-semibold">
                            {item.title}
                          </p>
                          <p className="popup-item-desc primary-font-semibold">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="popup-footer">
                  <ZoButton
                    variant="primary"
                    size="medium"
                    shape="squared"
                    label="Get Started"
                    onClick={initalizeFunnels}
                    className="okGotit"
                    style={{ width: '370px', fontWeight: 500 }}
                  />
                </div>
              </>
            )}

            {popupStep === 'loading' && (
              <div className="popup-loading">
                <span className="popup-status-icon">
                  <Player
                    src={SHARED_LOTTIES.GrowSetupLoaderLottie}
                    loop
                    autoplay
                    style={{ width: '150px', height: '150px' }}
                  />
                </span>
                <span className="contentSec">
                  <span className="popup-status-title primary-font-bold">
                    Preparing your ZoGrow Board…
                  </span>
                  <span className="popup-status-desc">
                    We’re analysing your groups and fetching customer data to
                    get your ZoGrow Board ready. Please hold on..
                  </span>
                  {/* <span className="popup-status-note">
                    Note: ZoGrow data is updated automatically twice a day.
                  </span> */}
                </span>
              </div>
            )}

            {popupStep === 'success' && (
              <div className="popup-success">
                <span className="popup-status-icon">
                  <img
                    width={194}
                    src="https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/success.gif"
                    alt="Success"
                  />
                </span>
                <span className="contentSec">
                  <span className="popup-status-title primary-font-bold">
                    Your ZoGrow Board is ready!
                  </span>
                  <span className="popup-status-desc">
                    Customer data has been processed, and your automatic groups
                    are now available. You can start exploring them right away.
                  </span>
                  <span className="popup-status-note">
                    Note: ZoGrow data updates automatically twice a day.
                  </span>
                </span>
                <ZoButton
                  variant="primary"
                  size="medium"
                  shape="squared"
                  label="Go to ZoGrow"
                  onClick={() => {
                    fetchFunnelsData();
                    setOpenPopup(false);
                  }}
                  className="okGotit"
                  style={{ width: '370px', fontWeight: 500 }}
                />
              </div>
            )}
          </div>
        </div>
      )}
      <ZoToast
        toastMessage={toastState.message}
        displayToast={toastState.isOpen}
        type={toastState.type}
        toastTime={3}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
    </div>
  );
};
