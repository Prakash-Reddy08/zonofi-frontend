import React, { useEffect, useMemo, useState } from 'react';
import { GetString, ZoButton, Slider } from '@zonofi/zo-components';
import './planYourBusiness.scss';
import {
  getWorkspace,
  PlanAndSubscriptionDetails,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  useLazyGetBusinessPlanDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { Button } from '@mui/material';
import moment from 'moment';

interface PlanYourBusinessProps {
  onSelect: (planCode: string) => void;
  updatePlanAPIResponse: any;
}

enum PlanName {
  On_Demand = 'On Demand',
  Prepaid_Basic = 'Basic - Prepaid',
  Prepaid_Pro = 'Pro - Prepaid',
  ' Enterprise Plan ' = 'Enterprise',
}

export const PlanYourBusiness: React.FC<PlanYourBusinessProps> = ({
  onSelect,
  updatePlanAPIResponse,
}) => {
  // local states
  const [selectedPlanBusiness, setselectedPlanBusiness] = useState<
    string | undefined
  >(undefined);
  const [suggestedPlan, setSuggestedPlan] = useState<string | undefined>(
    undefined
  );
  const [ordersPerQuarter, setOrdersPerQuarter] = useState<number>(0);

  // rtk states
  const workspaceData = useAppSelector(getWorkspace);

  // rtk apis
  const [getCreditAndBillilngAPI, getCreditAndBillilngAPIResponse] =
    useLazyGetBillingAndPlanDetailsQuery();

  const [getBusinessPlanDetailsAPI, getBusinessPlanDetailsAPIResponse] =
    useLazyGetBusinessPlanDetailsQuery();

  // useMemo
  const plans = useMemo(
    () => [
      {
        id: getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
          (x) => x?.plan_code === 'OND001'
        )?.name,
        planId: 'OND001',
        title:
          PlanName[
            getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
              (x) => x?.plan_code === 'OND001'
            )?.name
          ],
        titlePlan: '',
        price: '₹0',
        priceText: '/quarter',
        mrp: '₹10,000',
        contentBold: 'You only pay when you receive an order.',
        content:
          ' Ideal for businesses just starting out or with unpredictable sales volume.',
        zoButton: 'Buy Now',
        subTitle: 'Plan Includes',
        planTextOne: 'Billed @ ₹25 / Order received',
        planTextTwo: 'Buy your WhatsApp Credits',
        planTextThree: 'Buy your Services Credits*',
        planTextFour: 'No upfront cost - pay as you grow',
        planTextFive: 'Great for small businesses',
      },
      {
        id: getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
          (x) => x?.plan_code === 'Prebase001'
        )?.name,
        planId: 'Prebase001',
        title:
          PlanName[
            getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
              (x) => x?.plan_code === 'Prebase001'
            )?.name
          ],
        titlePlan: 'Popular',
        price: '₹20,000',
        priceText: '/quarter',
        mrp: '₹35,000',
        contentBold: 'Includes 1000 orders per quarter.',
        content:
          ' Perfect for growing businesses. Prepay and enjoy reduced per-order rates with added credit benefits.',
        zoButton: 'Buy Now',
        subTitle: 'Plan Includes',
        planTextOne: 'Billed @ ₹20 / Order received',
        planTextTwo: 'Includes ₹1000 WhatsApp Credits',
        planTextThree: 'Includes ₹2000 Services Credits*',
        planTextFour: 'Lower per-order costs',
        planTextFive: 'Suited for mid-size businesses',
      },
      {
        id: getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
          (x) => x?.plan_code === 'PrePro001'
        )?.name,
        planId: 'PrePro001',
        title:
          PlanName[
            getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
              (x) => x?.plan_code === 'PrePro001'
            )?.name
          ],
        price: '₹100,000',
        priceText: '/quarter',
        mrp: '₹125,000',
        contentBold: 'Includes 6600 orders per quarter.',
        content:
          ' Ideal for high-volume businesses. Get the best value with bulk order handling and high credit inclusion.',
        zoButton: 'Buy Now',
        subTitle: 'Plan Includes',
        planTextOne: 'Billed @ ₹15 / Order received',
        planTextTwo: 'Includes ₹2000 WhatsApp Credits',
        planTextThree: 'Includes ₹5000 Services Credits*',
        planTextFour: 'Best price per order',
        planTextFive: 'Recommended for enterprises with steady volume',
      },
      {
        id: getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
          (x) => x?.plan_code === 'EP001'
        )?.name,
        planId: 'EP001',
        title:
          PlanName[
            getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
              (x) => x?.plan_code === 'EP001'
            )?.name
          ],
        price: 'Custom Pricing',
        content:
          'For large businesses needing advanced services, personalized solutions, and large-scale execution.',
        zoButton: 'Contact Us',
        subTitle: 'Tailored For:',
        planTextOne: 'High order volumes',
        planTextTwo: 'End-to-end enterprise support',
        planTextThree: 'Wide implementation support',
      },
    ],
    [getBusinessPlanDetailsAPIResponse]
  );

  // functions
  const formatLabel = (value: number): string => {
    if (value > 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
    if (value > 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
    if (value > 1_000) return `${(value / 1_000).toFixed(1)}k`;
    return `${Math.round(value).toFixed(0)}`;
  };

  const handleSuggestPlan = (ordersPerQuarter: number) => {
    if (ordersPerQuarter < 2_000) {
      setselectedPlanBusiness('OND001');
      setSuggestedPlan('OND001');
    } else if (ordersPerQuarter >= 2_000 && ordersPerQuarter < 6_000) {
      setselectedPlanBusiness('Prebase001');
      setSuggestedPlan('Prebase001');
    } else if (ordersPerQuarter >= 6_000 && ordersPerQuarter < 10_000) {
      setselectedPlanBusiness('PrePro001');
      setSuggestedPlan('PrePro001');
    } else {
      setselectedPlanBusiness('EP001');
      setSuggestedPlan('EP001');
    }
  };

  const getCreditAndBillilngAPICall = () => {
    getCreditAndBillilngAPI({
      sellerWorkspaceId: workspaceData.id,
    });
  };

  //useMemos
  const planDetails: PlanAndSubscriptionDetails = useMemo(() => {
    return getCreditAndBillilngAPIResponse?.data?.planAndSubscriptionDetails;
  }, [getCreditAndBillilngAPIResponse]);

  // useEffects
  useEffect(() => {
    getCreditAndBillilngAPICall();
  }, []);

  useEffect(() => {
    getBusinessPlanDetailsAPI({
      params: {
        sellerWorkspaceId: workspaceData.id,
      },
    });
  }, []);

  useEffect(() => {
    if (getCreditAndBillilngAPIResponse?.data?.planAndSubscriptionDetails) {
      setselectedPlanBusiness(
        getCreditAndBillilngAPIResponse?.data?.planAndSubscriptionDetails
          ?.planId
      );
    }
  }, [getCreditAndBillilngAPIResponse]);

  useEffect(() => {
    const scrollToBottom = () => {
      const scrollToBottomBtn = document.getElementById('scrollToBottomBtn');
      const scrollContainer = document.querySelector(
        '.plan-your-business-container'
      );

      // Early return if elements don't exist
      if (!scrollToBottomBtn || !scrollContainer) return undefined;
      // Function to check if user is at the bottom of the container
      const isAtBottom = () => {
        const threshold = 30; // pixels from bottom
        return (
          scrollContainer.scrollTop + scrollContainer.clientHeight >=
          scrollContainer.scrollHeight - threshold
        );
      };

      // Function to toggle button visibility
      const toggleButtonVisibility = () => {
        if (isAtBottom()) {
          scrollToBottomBtn.classList.remove('visible');
        } else {
          scrollToBottomBtn.classList.add('visible');
        }
      };

      // Function to scroll to bottom smoothly
      const scrollToBottomHandler = () => {
        scrollContainer.scrollTo({
          top: scrollContainer.scrollHeight,
          behavior: 'smooth',
        });
      };

      // Event listeners
      scrollContainer.addEventListener('scroll', toggleButtonVisibility);
      window.addEventListener('resize', toggleButtonVisibility);
      scrollToBottomBtn.addEventListener('click', scrollToBottomHandler);

      // Initial check
      toggleButtonVisibility();

      // Cleanup function
      return () => {
        scrollContainer.removeEventListener('scroll', toggleButtonVisibility);
        window.removeEventListener('resize', toggleButtonVisibility);
        scrollToBottomBtn.removeEventListener('click', scrollToBottomHandler);
      };
    };

    scrollToBottom();
  }, []);

  return (
    <div className="plan-your-business">
      <div className="plan-your-business-container">
        <div className="plan-details-section">
          <div className="plan-details-section-item">
            <span className="primary-font-regular plan-details-section-item-top">
              Active plan
            </span>
            <div className="primary-font-semibold plan-details-section-item-bottom">
              <span className="plan-details-section-item-bottom-text">
                {
                  plans?.find((plan) => plan?.planId === planDetails?.planId)
                    ?.title
                }
              </span>
              <GetString
                text={planDetails?.subscriptionStatus}
                className="primary-font-regular plan-details-section-item-bottom-status-active"
              />
            </div>
          </div>
          <div className="plan-details-section-item">
            <span className="primary-font-regular plan-details-section-item-top">
              Plan Valid Till
            </span>
            <span className="primary-font-semibold plan-details-section-item-bottom">
              {planDetails?.subscription?.currentTermEndsAt
                ? moment(
                    planDetails?.subscription?.currentTermEndsAt || ''
                  ).format('DD MMM YYYY')
                : '-'}
            </span>
          </div>
          <div className="plan-details-section-item">
            <span className="primary-font-regular plan-details-section-item-top">
              Billing period
            </span>
            <span className="primary-font-semibold plan-details-section-item-bottom">
              {planDetails?.subscription.interval}{' '}
              {planDetails?.subscription.interval_unit}
            </span>
          </div>
          <div className="plan-details-section-item">
            <span className="primary-font-regular plan-details-section-item-top">
              Bill Amount
            </span>
            <span className="primary-font-semibold plan-details-section-item-bottom">
              {planDetails?.subscription?.amount}
            </span>
          </div>
          <Button
            variant="outlined"
            endIcon={
              <CustomSvg
                svg={SHARED_SVGS.External_Link}
                colors={{ fill: '#32A7E8' }}
                width={20}
                height={20}
              />
            }
            sx={{
              border: '1px solid #32A7E8',
              padding: '6px 12px',
              alignItems: 'center',
              gap: '8px',
              color: '#33A7E8',
              background: 'transparent',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: '#e0f2fe',
                borderColor: '#33A7E8',
              },
              fontSize: {
                xs: 14, // Default for extra small screens
                sm: 14, // Small screens
                md: 14, // Medium screens
                lg: 14, // Large screens (up to 1440px)
                xl: 16, // Extra large screens (1441px and above)
              },
            }}
          >
            <span className="primary-font-semibold plan-details-section-button">
              View Payments
            </span>
          </Button>
        </div>
        <div className="details_plan_sec primary-font-regular">
          <div className="list">
            <div className="plan-grid">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`plan_card ${
                    selectedPlanBusiness === plan?.planId ? 'active' : ''
                  }`}
                  onClick={() => setselectedPlanBusiness(plan?.planId)}
                >
                  <div className="planList">
                    <div className="planListHeader">
                      <div className="titlePlanContainer">
                        <div className="titlePlan">
                          <h3 className="primary-font-bold">{plan.title}</h3>
                        </div>
                        <div className="priceSection">
                          <p className="price primary-font-semibold">
                            {plan.price}{' '}
                            {plan.priceText && <span>{plan.priceText}</span>}
                          </p>
                          {plan.mrp && <p className="mrp">{plan.mrp}</p>}
                        </div>
                      </div>
                      {planDetails?.planId === plan?.planId && (
                        <GetString
                          text="Current Plan"
                          className="currentPlan primary-font-semibold"
                        />
                      )}
                      {index !== 0 &&
                        suggestedPlan === plan?.planId &&
                        planDetails?.planId !== plan?.planId && (
                          <GetString
                            text="Suggested Plan"
                            className="suggestedPlan primary-font-semibold"
                          />
                        )}
                    </div>
                    <p className="desc">
                      {plan.contentBold && <strong>{plan.contentBold}</strong>}
                      {plan.content}
                    </p>
                    {plan.zoButton && (
                      <ZoButton
                        label={
                          plan?.planId === planDetails?.planId &&
                          index >=
                            plans?.findIndex(
                              (plan) => plan?.planId === planDetails?.planId
                            )
                            ? 'Active Now'
                            : plan?.zoButton
                        }
                        disabled={
                          selectedPlanBusiness !== plan?.planId ||
                          plan?.planId === planDetails?.planId ||
                          index <
                            plans.findIndex(
                              (plan) => plan?.planId === planDetails.planId
                            )
                        }
                        isLoading={
                          updatePlanAPIResponse?.isLoading &&
                          selectedPlanBusiness === plan?.planId
                        }
                        onClick={async (e) => {
                          // onUpdateValue('selectedPlan', plan.title);
                          // localStorage.setItem('selectedPlan', plan.title);
                          console.log(
                            'selected plan id from plan list: ',
                            plan?.planId
                          );
                          let planCode =
                            getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
                              (item) => item?.plan_code?.trim() === plan?.planId
                            )?.plan_code;
                          if (plan?.planId === 'EP001') {
                            planCode = 'custom';
                          }
                          if (planCode) {
                            //   setSellerDetails((prev) => {
                            //     return {
                            //       ...prev,
                            //       planCode,
                            //     };
                            //   });
                            await onSelect(planCode);
                          }
                        }}
                        style={{
                          ...(selectedPlanBusiness === plan?.planId
                            ? {
                                ...(plan?.planId !== planDetails?.planId &&
                                index >=
                                  plans?.findIndex(
                                    (plan) =>
                                      plan?.planId === planDetails?.planId
                                  )
                                  ? {
                                      background:
                                        'linear-gradient(93.07deg, #32A7E8 6.97%, #8C3CFF 113.11%)',
                                      color: '#fff',
                                    }
                                  : {
                                      background: '#f0f0f0',
                                      color: '#454545',
                                    }),
                              }
                            : {
                                color: '#fff',
                                background: '#32A7E8',
                              }),
                        }}
                        className="sign-up-now-btn planBusiness"
                      />
                    )}
                    <p className="planInclude">{plan.subTitle}</p>
                    <ul>
                      {plan.planTextOne && (
                        <li>
                          <img
                            src={SHARED_SVGS.CheckIconBlack}
                            width={16}
                            height={16}
                          />
                          {plan.planTextOne}
                        </li>
                      )}
                      {plan.planTextTwo && (
                        <li>
                          <img
                            src={SHARED_SVGS.CheckIconBlack}
                            width={16}
                            height={16}
                          />
                          {plan.planTextTwo}
                        </li>
                      )}
                      {plan.planTextThree && (
                        <li>
                          <img
                            src={SHARED_SVGS.CheckIconBlack}
                            width={16}
                            height={16}
                          />
                          {plan.planTextThree}
                        </li>
                      )}
                      {plan.planTextFour && (
                        <li>
                          <img
                            src={SHARED_SVGS.CheckIconBlack}
                            width={16}
                            height={16}
                          />
                          {plan.planTextFour}
                        </li>
                      )}
                      {plan.planTextFive && (
                        <li>
                          <img
                            src={SHARED_SVGS.CheckIconBlack}
                            width={16}
                            height={16}
                          />
                          {plan.planTextFive}
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <button
          className="scroll-to-bottom"
          id="scrollToBottomBtn"
          aria-label="Scroll to bottom"
        >
          <div className="arrow-down"></div>
        </button>
        <div className="bottom_content primary-font-regular">
          <p>
            Optional Services* for master data preparation, integration testing,
            campaign designs, data analysis etc.: ₹2000/ manday online from
            Partners@ZöTok
          </p>
          <p>
            Optional Custom Development Services* for ERP Integrations, New
            Workflows, Product Features etc.: ₹10,000/ manday online from
            API@ZöTok.
          </p>
        </div>
        <div className="know-your-plan-container primary-font-regular">
          <div className="primary-font-regular know-your-plan-container-content">
            <span className="primary-font-semibold know-your-plan-container-content-header">
              Know Your Plan
            </span>
            <span className="primary-font-regular know-your-plan-container-content-description">
              Slide the bar below to select your expected order volume per
              quarter. We’ll suggest the best plan for you!
            </span>
            <span className="primary-font-semibold know-your-plan-container-content-orders">
              {' '}
              <span className="primary-font-semibold">
                {formatLabel(ordersPerQuarter)}
              </span>{' '}
              orders per quarter
            </span>
          </div>
          <div className="know-your-plan-container-order-indicator">
            <Slider
              divisions={6}
              maxValue={12000}
              disableFloat={true}
              sliderClassName="slider-myaccount"
              sliderMarkingsClassName="slider-markings-myaccount"
              sliderMarkingsTextClassName="slider-markings-text-myaccount primary-font-regular"
              sliderValueDisplayClassName="slider-value-display-myaccount primary-font-semibold"
              formatLabel={formatLabel}
              setOrdersPerQuarter={setOrdersPerQuarter}
              defaultValue={0}
              onUpdatePlan={() => handleSuggestPlan(ordersPerQuarter)}
            />
          </div>
        </div>
        {/* <ErrorToast
        isError={errorObj.isError}
        errorMsg={errorObj.errorMsg}
        onClose={closeErrorToast}
      /> */}
      </div>
    </div>
  );
};
