import React, { useState } from 'react';
import { Feature, Plan } from './hooks/use-payment-modal';
import { ALL_ROUTES, SHARED_PNGS } from '@zonofi/shared';
import { ZoButton, ZoSelect, Slider } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import FeaturesCarousel from './hooks/payment-modal-carousel';
import { getOverlay, useAppSelector } from '@zonofi/seller-rtk-store';

type PricingScreenProps = {
  setIsOpen: (open: boolean) => void;
  currency: 'INR' | 'USD';
  setCurrency: (currency: 'INR' | 'USD') => void;
  activeCustomers: number;
  setActiveCustomers: (count: number) => void;
  plans: Plan[];
  formatPrice: (inr: number, usd: number) => string;
  handlePlanSelect: (plan: Plan) => void;
  features: Feature[];
  handleSuggestPlan: (ordersPerQuarter: number) => void;
  isLoading: boolean;
  selectedPlan: Plan | null;
  isPaymentScreen?: boolean;
  currentPlan?: string | null;
};

export const PricingScreen: React.FC<PricingScreenProps> = ({
  setIsOpen,
  currency,
  setCurrency,
  activeCustomers,
  setActiveCustomers,
  plans,
  formatPrice,
  handlePlanSelect,
  features,
  handleSuggestPlan,
  isLoading,
  selectedPlan,
  isPaymentScreen,
  currentPlan,
}) => {
  const formatLabel = (value: number): string => {
    if (value > 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
    if (value > 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
    if (value > 1_000) return `${(value / 1_000).toFixed(1)}k`;
    return `${Math.round(value).toFixed(0)}`;
  };
  const [ordersPerQuarter, setOrdersPerQuarter] = useState<number>(0);

  let showCustomerSlider = false;
  console.log('isPaymentScreen: ', isPaymentScreen);
  console.log('currentPlan: ', currentPlan);
  if (isPaymentScreen) {
    if (currentPlan) {
      showCustomerSlider = false;
    } else {
      showCustomerSlider = true;
    }
  } else {
    showCustomerSlider = true;
  }

  const navigate = useNavigate();

  const disableOverlayFooter = useAppSelector(getOverlay);

  return (
    <div
      className="pricing-modal-content"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
      }}
    >
      <div className="pricing-modal-header" style={{ marginBottom: '12px' }}>
        <h2 className="primary-font-bold">Choose your Plan</h2>
      </div>
      <div
        className="plan-content"
        style={{
          flex: 1,
          overflowY: 'auto',
          paddingBottom: '0px', // Add padding to ensure content isn't hidden behind the fixed footer
        }}
      >
        <div className="plan-content-top">
          <div className="plan-selector-container primary-font-bold">
            Simple pricing. Single product. Unlimited users
          </div>
          {/* <div className="plan-selector">
            <h3 className="primary-font-semibold">Choose Your Plan</h3>
            <ZoSelect
              value={currency}
              onSelectValue={(value) => setCurrency(value as 'INR' | 'USD')}
              options={[
                { value: 'INR', label: ' ₹ INR' },
                { value: 'USD', label: '$ USD' },
              ]}
              placeholder="Select Currency"
              customInputStyle={{
                width: 'max-content',
                backgroundColor: '#FFFFFF',
              }}
              customZoContainerStyle={{
                width: 'max-content',
              }}
              startAdornment={
                <div className="primary-font-regular seller-font-regular">
                  {currency === 'INR' ? ' ₹' : '$'}
                </div>
              }
            />
          </div> */}
          {showCustomerSlider && (
            <div className="customer-slider">
              <div
                className="custom-slider-top"
                style={{ gap: '2px', marginTop: '2px' }}
              >
                <h4 className="primary-font-semibold">
                  No.of active customers per month
                </h4>
                <p className="primary-font-semibold">
                  Active Customer = Any inbound or outbound communication on
                  ZöTok in a month - excluding Marketing Campaigns.
                </p>
              </div>
              <div className="pricing-screen-slider">
                <Slider
                  divisions={6}
                  maxValue={6000}
                  disableFloat={true}
                  sliderClassName="slider-pricing-screen"
                  sliderMarkingsClassName="slider-markings-pricing-screen"
                  sliderMarkingsTextClassName="slider-markings-text-pricing-screen primary-font-regular"
                  sliderValueDisplayClassName="slider-value-display-pricing-screen primary-font-semibold"
                  formatLabel={formatLabel}
                  setOrdersPerQuarter={setOrdersPerQuarter}
                  defaultValue={0}
                  onUpdatePlan={() => {
                    handleSuggestPlan(ordersPerQuarter);
                  }}
                  sliderMarkingFill="slider-markings-fill-pricing-screen"
                  sliderPinClassName="slider-pin-pricing-screen"
                />
              </div>
            </div>
          )}
          <div className="plans-grid">
            {plans.map((plan) => {
              let isCurrentPlanSelected = plan.name === currentPlan;
              if (
                plan.name === 'Corporate' &&
                currentPlan?.trim() === 'Enterprise Plan'
              ) {
                isCurrentPlanSelected = true;
              }
              return (
                <div
                  key={plan.id}
                  className={`plan-card 
                  ${
                    (plan.suggested && !currentPlan) || isCurrentPlanSelected
                      ? 'suggested'
                      : ''
                  }`}
                >
                  {plan.suggested && !currentPlan && !isCurrentPlanSelected && (
                    <div className="suggested-badge primary-font-regular">
                      Suggested
                    </div>
                  )}
                  {isCurrentPlanSelected && (
                    <div className="suggested-badge primary-font-regular">
                      Active
                    </div>
                  )}
                  <img className="plan-icon" src={plan.icon} alt="" />
                  <div className="plan-details">
                    <h4 className="primary-font-semibold">{plan.name}</h4>
                    <p className="primary-font-semibold">{plan.description}</p>
                    <div className="plan-price">
                      {plan.id === 'corporate' ? (
                        <div className="primary-font-bold">
                          Set Up + Monthly Fee
                        </div>
                      ) : (
                        <div className="primary-font-bold">
                          <span className="plan-price-value">
                            {formatPrice(plan.priceINR, plan.priceUSD)}
                          </span>

                          <span className="primary-font-regular plan-price-month">
                            /month
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="plan-card-bottom">
                    {plan.id === 'corporate' ? (
                      <div className="primary-font-regular plan-card-bottom-extra-details">
                        <p>Avg ₹2.5/ conversation</p>
                        <p>Customer workflow/integration</p>
                        <p>Implementation support</p>
                      </div>
                    ) : null}
                    {isPaymentScreen && isCurrentPlanSelected ? null : (
                      <ZoButton
                        label={
                          plan.id === 'corporate'
                            ? 'Contact Us'
                            : 'Choose This Plan'
                        }
                        onClick={() => handlePlanSelect(plan)}
                        variant="primary"
                        className={`plan-btn ${
                          plan.suggested ? 'btn-suggested' : ''
                        }`}
                        isLoading={isLoading && selectedPlan?.id === plan.id}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="additional-info">
            <div className="info-item right-bordered">
              <img
                className="info-icon"
                width={32}
                alt=""
                src={SHARED_PNGS.RupeeImg}
              />
              <div>
                <span className="primary-font-regular">
                  *Additional usage billed ₹10/ active customer/month.{' '}
                </span>
                <a
                  href="https://www.zotok.ai/fairusagepolicy"
                  className="primary-font-regular"
                >
                  Fair usage policy apply
                </a>
              </div>
            </div>

            <div className="info-item right-bordered">
              <img
                className="info-icon"
                width={32}
                alt=""
                src={SHARED_PNGS.FreeImg}
              />
              <div className="primary-font-regular">
                <strong>WABA set up charges - zero.</strong> Facebook / Meta
                charges on Actuals.
              </div>
            </div>

            <div className="info-item" style={{ paddingRight: 0 }}>
              <img
                className="info-icon"
                width={32}
                alt=""
                src={SHARED_PNGS.CalendarImg}
              />
              <div className="primary-font-regular">
                Monthly billing starts 15 day after payment.{' '}
                <strong>No questions asked refund within this period.</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="features-section">
          <h3 className="primary-font-bold" style={{ marginBottom: '8px' }}>
            What you get!
          </h3>
          <div className="features-grid">
            <FeaturesCarousel features={features} />
          </div>
        </div>
      </div>
      {!disableOverlayFooter && (
        <div
          className="trial-section"
          style={{
            position: 'relative',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '16px 24px',
            zIndex: 10,
            borderRadius: 12,
          }}
        >
          <div className="trial-content">
            <p className="primary-font-semibold" style={{ margin: 0 }}>
              Still unsure? Send a test campaign and see exactly how customers
              place orders in the simulator — you'll even receive the order
              yourself. Click "Try Now" to experience it firsthand.
            </p>
            <ZoButton
              className="try-now-btn"
              onClick={() => {
                setIsOpen(false);
                navigate(ALL_ROUTES.CAMPAIGN_JTBD_TYPE_SELECTION_PAGE.path);
              }}
              label={'Try Now'}
            />
          </div>
        </div>
      )}

      {/* Fixed trial section that acts as a footer */}
    </div>
  );
};
