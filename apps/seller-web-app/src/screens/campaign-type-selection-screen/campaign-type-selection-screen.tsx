import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CustomPopUp,
  SHARED_PNGS,
  SHARED_SVGS,
  SuccessModal,
  globalStyles,
} from '@zonofi/shared';
import { GetString, ZoButton } from '@zonofi/zo-components';
import React, { useState } from 'react';
import './campaign-type-selection-screen.scss';
import { useNavigate } from 'react-router-dom';
import { PaymentModal } from '@zonofi/seller-tour-stack';
import { SearchSelectCustomersDrawer } from '../campaign-jtbd-creation/search-and-add-customers/search-select-customers-drawer';
import { useAppSelector, getCampaignData } from '@zonofi/seller-rtk-store';

interface CampaignTypeSelectionScreenProps {
  dummy?: never;
}

export const CampaignTypeSelectionScreen: React.FC<
  CampaignTypeSelectionScreenProps
> = ({ dummy }) => {
  const navigate = useNavigate();
  const [open, setIsOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [isTrialCustomer, setIsTrialCustomer] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState(false);
  const campaignData = useAppSelector(getCampaignData);

  return (
    <>
      <div className="campaign-type-selection-screen">
        <div className="campaign-type-selection-screen-header">
          <div className="campaign-type-selection-screen-header-line1">
            <span className="line1-text primary-font-bold">
              Seems no plan is active.{' '}
            </span>
            <span className="line1-text-btn primary-font-semibold">
              Select your plan
            </span>
          </div>
          <div className="campaign-type-selection-screen-header-line2">
            <span className="line2-text primary-font-bold">
              Let us still publish the test campaign and review the customer
              experience here{' '}
              <span role="img" aria-label="rocket">
                🚀
              </span>
            </span>
          </div>
        </div>
        <div className="campaign-type-selection-screen-body">
          <span className="campaign-type-selection-screen-body-header primary-font-bold">
            How would you want to publish the campaign?
          </span>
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
                  Send your campaign directly to your customers on WhatsApp. Get
                  faster engagement with images, offers, and order links
                  delivered straight to their chats.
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
                <ZoButton
                  label={'Publish on WhatsApp'}
                  onClick={() => {
                    setSuccessModal(true);
                  }}
                  className="card-button whatsapp-btn"
                  startIcon={<img src={SHARED_SVGS.WhatsappBlackIcon} alt="" />}
                />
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
                  CTWA
                </span>
                <span className="card-text-description primary-font-regular">
                  Publish your campaign to Facebook and reach a broader
                  audience. Boost visibility with engaging visuals and drive
                  interest through likes, shares, and comments.
                </span>
              </div>
              <ZoButton
                label={'Post Ad for CTWA'}
                onClick={() => {
                  navigate(ALL_ROUTES.FACEBOOK_CAMPAIGN_SIMULATOR_PAGE.path);
                }}
                className="card-button ctwa-btn"
                startIcon={<img src={SHARED_SVGS.FacebookWhiteIcon} alt="" />}
              />
            </div>
          </div>
        </div>
      </div>
      {open && <PaymentModal setIsOpen={setIsOpen} />}
      {drawerOpen && (
        <SearchSelectCustomersDrawer
          drawerOpen={drawerOpen}
          onClose={() => {
            setDrawerOpen(false);
          }}
          setSuccessModal={setSuccessModal}
          showTrialCustomers={campaignData?.isSubscribed && isTrialCustomer}
          assignedCustomerIds={[]}
        />
      )}
      <SuccessModal
        open={successModal}
        onClose={() => {
          setSuccessModal(false);
        }}
        heading={
          campaignData?.isSubscribed
            ? 'Campaign Published'
            : 'Campaign Saved as Draft'
        }
        content={
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <GetString
              text={
                campaignData?.isSubscribed
                  ? 'You have successfully published campaign'
                  : 'Campaign saved successfully! You can publish later from the campaign list or detailed view'
              }
              fontColor="#595959"
              fontSize="16px"
              fontStyle="regular"
            />
          </div>
        }
        primaryButton={{
          text: 'View Campaign',
          onPress: () => {
            if (campaignData?.isSubscribed) {
              navigate(
                `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${campaignData?.selectedCampaignId}`
              );
            }
          },
        }}
        cancelButton={{
          text: 'Close',
          onPress: () => {
            setSuccessModal(false);
          },
        }}
        headingStyle={{ fontSize: 14, color: '#000000', fontWeight: 600 }}
        contentStyle={{ fontSize: 16, fontWeight: 400, color: '#595959' }}
        imageContent={
          <img src={SHARED_SVGS?.CampaginSuccessSvg} alt="campaginSuccess" />
        }
      />
    </>
  );
};
