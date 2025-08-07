import {
  ALL_ROUTES,
  CustomPopUp,
  SHARED_PNGS,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import { GetString, ZoButton } from '@zonofi/zo-components';
import React from 'react';
import './campaign-type-selection-screen.scss';

import { PaymentModal } from '@zonofi/seller-tour-stack';
import { SearchSelectCustomersDrawer } from '../campaign-jtbd-creation/search-and-add-customers/search-select-customers-drawer';
import {
  useAppSelector,
  getCampaignData,
  getWorkspace,
  dispatch,
  updateIsWabaSetupDrawerOpen,
  updateActiveTourTooltipIndex,
  updateIsPaymentModalOpen,
} from '@zonofi/seller-rtk-store';
import { Player } from '@lottiefiles/react-lottie-player';
import { useCampaignTypeSelection } from './hooks/use-campaign-type-selection-screen';
import { CampaignProgressBar } from './campaign-progress-bar';
import WabaSetupNudgeModal from './waba-setup-nudge-modal';

export const CampaignTypeSelectionScreen: React.FC = () => {
  const {
    isTourActive,
    campaignData,
    open,
    setIsOpen,
    handleLottieComplete,
    drawerOpen,
    setDrawerOpen,
    isPopupOpen,
    setIsPopupOpen,
    isTrialCustomer,
    setIsTrialCustomer,
    successModal,
    setSuccessModal,
    onClickPublish,
    lotties,
    lottieIndex,
    setSelectedCampaignAction,
    selectedCampaignAction,
    openWabaSetupNudgeModal,
    setOpenWabaSetupNudgeModal,
  } = useCampaignTypeSelection();

  const getStage = (index: number) => {
    switch (index) {
      case 0:
        return 'prepare';
      case 1:
        return 'publish';
      case 2:
        return 'send';
      // case 3:
      //   return 'complete';
      default:
        return 'complete';
    }
  };

  const isPlanActive = useAppSelector(getWorkspace)?.isActivePlan;

  return (
    <>
      {!successModal && (
        <div className="campaign-type-selection-screen">
          {!isPlanActive ? (
            <div className="campaign-type-selection-screen-header">
              <div className="campaign-type-selection-screen-header-line1">
                <span className="line1-text primary-font-bold">
                  Seems no plan is active.{' '}
                </span>
                <span
                  onClick={() => {
                    dispatch(updateIsPaymentModalOpen(true));
                  }}
                  className="line1-text-btn primary-font-semibold"
                >
                  Select your plan
                </span>
              </div>
              <div className="campaign-type-selection-screen-header-line2">
                <span className="line2-text primary-font-bold">
                  You can still publish a test campaign and see how it works.
                  {/* <span role="img" aria-label="rocket">
                    🚀
                  </span> */}
                </span>
              </div>
            </div>
          ) : (
            <></>
            // <div className="campaign-type-selection-screen-waba-setup-popup">
            //   <img
            //     src={SHARED_SVGS.iconInfo}
            //     style={{ height: 20, width: 20 }}
            //   />
            //   <GetString
            //     text={`Select a plan to setup your WhatsApp Business Account (WABA) on ZöTok! `}
            //     fontStyle="semibold"
            //     fontSize="14px"
            //   />
            //   <GetString
            //     text={'Select your Plan'}
            //     fontColor="#32A7E8"
            //     fontStyle="semibold"
            //     fontSize="14px"
            //     style={{
            //       cursor: 'pointer',
            //       ...globalStyles.mL6,
            //     }}
            //     onClick={() => {}}
            //   />
            // </div>
          )}
          <div className="campaign-type-selection-screen-body">
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <span className="campaign-type-selection-screen-body-header primary-font-bold">
                How would you want to publish the campaign?
              </span>
              <span
                className="campaign-type-selection-screen-body-header primary-font-regular"
                style={{ fontSize: '16px', color: '#565656' }}
              >
                Campaign • GenAI Conversations • Contextual Engagement • Enquiry
                / Orders{' '}
              </span>
            </div>
            <div className="campaign-type-selection-screen-body-cards">
              <div className="campaign-type-selection-screen-body-cards-card">
                <img
                  src={SHARED_PNGS.PublishOnWhatsapp}
                  alt=""
                  className="card-image"
                />
                <div className="card-text">
                  <span className="card-text-heading primary-font-semibold">
                    WhatsApp
                  </span>
                  <span className="card-text-description primary-font-regular">
                    • Upsell/ Increase Basket Size to existing customers
                    <br />
                    • Reactivate dormant customers <br />• Engage with inactive/
                    new customers.
                  </span>
                </div>
                {campaignData?.isSubscribed ? (
                  <CustomPopUp
                    icon={
                      <ZoButton
                        label={'Publish on WhatsApp'}
                        className="card-button whatsapp-btn"
                        onClick={() => {}}
                        startIcon={
                          <img src={SHARED_SVGS.WhatsappBlackIcon} alt="" />
                        }
                      />
                    }
                    open={isPopupOpen}
                    event="click"
                    onOpen={() => setIsPopupOpen(true)}
                    onClose={() => setIsPopupOpen(false)}
                    position={['bottom left', 'bottom right']}
                    arrow={false}
                    topContainerStyles={{
                      alignSelf: 'flex-start',
                      width: '100%',
                    }}
                    content={
                      <div
                        style={{
                          borderRadius: 6,
                          height: 'auto',
                          boxShadow: '0 0 12px 0 rgba(0, 0, 0, 0.25)',
                          paddingBottom: 4,
                        }}
                      >
                        <div
                          className="select-customers-container"
                          onClick={() => {
                            setIsPopupOpen(false);
                            setIsTrialCustomer(true);
                            setDrawerOpen(true);
                          }}
                          style={{
                            ...globalStyles.flexColumnAlFlexStart,
                            padding: '12px 12px 12px 16px',
                          }}
                        >
                          <div
                            style={{
                              fontSize: 14,
                            }}
                            className="primary-font-regular"
                          >
                            Publish to Trial Customers
                          </div>
                          <GetString
                            text={
                              'Try and experience the campaign journey with test customers.'
                            }
                            fontColor="#595959"
                            fontSize="12px"
                          />
                        </div>

                        <div
                          className="select-customers-container"
                          onClick={() => {
                            setIsTrialCustomer(false);
                            setIsPopupOpen(false);
                            setDrawerOpen(true);
                          }}
                          style={{
                            ...globalStyles.flexColumnAlFlexStart,
                            padding: '12px 12px 12px 16px',
                          }}
                        >
                          <div
                            style={{
                              fontSize: 14,
                            }}
                            className="primary-font-regular"
                          >
                            Publish to Active Customers
                          </div>
                          <GetString
                            text={
                              'Select your customers and publish the campaign to your actual active audience.'
                            }
                            fontColor="#595959"
                            fontSize="12px"
                          />
                        </div>
                      </div>
                    }
                  />
                ) : (
                  <span
                    style={{
                      ...globalStyles.flexColumnAlFlexStart,
                      gap: 0,
                      display: 'flex',
                      width: '100%',
                    }}
                  >
                    <ZoButton
                      label={'Publish on WhatsApp'}
                      onClick={() => {
                        if (isTourActive) {
                          dispatch(updateActiveTourTooltipIndex(11));
                        }
                        onClickPublish(
                          true,
                          campaignData?.selectedCampaignId,
                          []
                        );
                        setSelectedCampaignAction('whatsApp');
                        setSuccessModal(true);
                      }}
                      className="card-button whatsapp-btn"
                      startIcon={
                        <img src={SHARED_SVGS.WhatsappWhiteIcon} alt="" />
                      }
                    />
                    <span
                      style={{
                        color: '#8C8C8C',
                        fontSize: 12,
                        lineHeight: '16px',
                        fontWeight: 400,
                        fontFamily: 'Segoe-UI-VF',
                        textAlign: 'center',
                        fontVariantNumeric: 'lining-nums proportional-nums',
                        display: 'block',
                        padding: '8px 12px',
                        margin: '0 auto',
                      }}
                    >
                      Conversation/ engagement Messaging • Known customer list.
                      <br />• ~₹0.90/delivered message
                    </span>
                  </span>
                )}
              </div>
              <div className="campaign-type-selection-screen-body-cards-card">
                <img
                  src={SHARED_PNGS.PublishOnCtwa}
                  alt=""
                  className="card-image"
                />
                <div className="card-text">
                  <span className="card-text-heading primary-font-semibold">
                    Click to WhatsApp (CTWA) on Facebook/ Insta
                  </span>
                  <span className="card-text-description primary-font-regular">
                    • Get new 'look alike' customers with sharp filters
                    <br />
                    • Direct them to WhatsApp to answer business queries
                    <br />• Drive conversations, engagement and enquiries/
                    orders.
                  </span>
                </div>
                <span
                  style={{
                    ...globalStyles.flexColumnAlFlexStart,
                    gap: 0,
                    display: 'flex',
                    width: '100%',
                  }}
                >
                  <ZoButton
                    label={'Post Ad for CTWA'}
                    onClick={() => {
                      setSelectedCampaignAction('CTWA');
                      setSuccessModal(true);
                      dispatch(updateActiveTourTooltipIndex(14));
                    }}
                    className="card-button ctwa-btn"
                    startIcon={
                      <img src={SHARED_SVGS.FacebookWhiteIcon} alt="" />
                    }
                  />
                  <span
                    style={{
                      color: '#8C8C8C',
                      fontSize: 12,
                      lineHeight: '16px',
                      fontWeight: 400,
                      fontFamily: 'Segoe-UI-VF',
                      textAlign: 'center',
                      fontVariantNumeric: 'lining-nums proportional-nums',
                      display: 'block',
                      padding: '8px 12px',
                      margin: '0 auto',
                    }}
                  >
                    Upper Funnel Messaging • Heuristic Targeting <br />• ~₹0.1 -
                    ₹0.3/impression
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* {open && <PaymentModal onSetupWaba={() => {}} setIsOpen={setIsOpen} />} */}
      {drawerOpen && (
        <SearchSelectCustomersDrawer
          drawerOpen={drawerOpen}
          onClose={() => {
            setDrawerOpen(false);
          }}
          onClickPublish={onClickPublish}
          setSuccessModal={(bool) => {
            onClickPublish(
              true,
              campaignData?.selectedCampaignId,
              campaignData?.customersIds
            );
            setSelectedCampaignAction('whatsApp');
            setSuccessModal(bool);
          }}
          showTrialCustomers={campaignData?.isSubscribed && isTrialCustomer}
          assignedCustomerIds={[]}
        />
      )}

      {
        <WabaSetupNudgeModal
          open={openWabaSetupNudgeModal}
          onClose={() => {
            setOpenWabaSetupNudgeModal(false);
          }}
          primaryButton={{
            onPress: () => {
              dispatch(updateIsWabaSetupDrawerOpen(true));
              setOpenWabaSetupNudgeModal(false);
            },
          }}
          secondaryButton={{
            onPress: () => {
              setOpenWabaSetupNudgeModal(false);
            },
          }}
        />
      }

      {successModal && (
        <div className="lotties-module-container">
          <GetString
            text={
              selectedCampaignAction === 'whatsApp'
                ? 'Publish on WhatsApp'
                : 'Post Ad for CTWA'
            }
            fontStyle="bold"
            fontSize="24px"
          />
          <div className="lotties-loader-container">
            <Player
              src={lotties[lottieIndex]}
              autoplay
              keepLastFrame
              onEvent={(event) => {
                if (event === 'complete') {
                  handleLottieComplete();
                }
              }}
            />
          </div>
          <CampaignProgressBar
            publishingType={selectedCampaignAction}
            stage={getStage(lottieIndex)}
          />
        </div>
      )}
    </>
  );
};
