import React, { useEffect, useState } from 'react';
import { GetString, ZoButton } from '@zonofi/zo-components';
import './planYourBusiness.scss';
import {
  getWorkspace,
  Plan,
  PlanAndSubscriptionDetails,
  UpgradePlanResponse,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  useLazyGetBusinessPlanDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { Button } from '@mui/material';
import { Slider } from '../../../slider/slider';
import moment from 'moment';
// import { ErrorToast } from '../components';

interface PlanYourBusinessProps {
  onSelect: (planCode: string) => void;
  updatePlanAPIResponse: any;
  //   setSellerDetails: React.Dispatch<React.SetStateAction<SellerDetails>>;
  //   onError: () => void;
  //   onUpdateValue: (key: string, value: string) => void;
  //   errorObj: {
  //     isError: boolean;
  //     errorMsg: string;
  //   };
  //   closeErrorToast: () => void;
}

const plans = [
  {
    id: 'On_Demand',
    title: 'On Demand',
    titlePlan: '',
    price: '₹0',
    priceText: '/quarter',
    mrp: '₹10,000',
    contentBold: 'You only pay when you receive an order.',
    content:
      ' Ideal for businesses just starting out or with unpredictable sales volume.',
    zoButton: 'Activate Now',
    subTitle: 'Plan Includes',
    planTextOne: 'Billed @ ₹25 / Order received',
    planTextTwo: 'Buy your WhatsApp Credits',
    planTextThree: 'Buy your Services Credits*',
    planTextFour: 'No upfront cost - pay as you grow',
    planTextFive: 'Great for small businesses',
  },
  {
    id: 'Prepaid_Basic',
    title: 'Basic - Prepaid',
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
    id: 'Prepaid_Pro',
    title: 'Pro - Prepaid',
    price: '₹100,000',
    priceText: '/quarter',
    mrp: '₹125,000',
    contentBold: 'Includes 6600 orders per quarter.',
    content:
      ' Ideal for high-volume businesses. Get the best value with bulk order handling and high credit inclusion.',
    zoButton: 'Go Pro Now',
    subTitle: 'Plan Includes',
    planTextOne: 'Billed @ ₹15 / Order received',
    planTextTwo: 'Includes ₹2000 WhatsApp Credits',
    planTextThree: 'Includes ₹5000 Services Credits*',
    planTextFour: 'Best price per order',
    planTextFive: 'Recommended for enterprises with steady volume',
  },
  {
    id: 'Custom_Pricing',
    title: 'Enterprise',
    price: 'Custom Pricing',
    content:
      'For large businesses needing advanced services, personalized solutions, and large-scale execution.',
    zoButton: 'Contact Us',
    subTitle: 'Tailored For:',
    planTextOne: 'High order volumes',
    planTextTwo: 'End-to-end enterprise support',
    planTextThree: 'Wide implementation support',
  },
];

export const PlanYourBusiness: React.FC<PlanYourBusinessProps> = ({
  onSelect,
  updatePlanAPIResponse,
  //   onError,
  //   errorObj,
  //   closeErrorToast,
}) => {
  const [selectedPlanBusiness, setselectedPlanBusiness] = useState<
    string | undefined
  >(undefined);

  const [suggestedPlan, setSuggestedPlan] = useState<string>('On_Demand');

  const workspaceData = useAppSelector(getWorkspace);

  const [getCreditAndBillilngAPI, getCreditAndBillilngAPIResponse] =
    useLazyGetBillingAndPlanDetailsQuery();

  // TODO : Plan Details API integration
  // const [plans, setPlans] = useState<Plan[]>([]);

  const [ordersPerQuarter, setOrdersPerQuarter] = useState<number>(800);

  const [getBusinessPlanDetailsAPI, getBusinessPlanDetailsAPIResponse] =
    useLazyGetBusinessPlanDetailsQuery();

  const formatLabel = (value: number): string => {
    if (value > 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
    if (value > 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
    if (value > 1_000) return `${(value / 1_000).toFixed(1)}k`;
    return `${Math.round(value).toFixed(0)}`;
  };

  const handleSuggestPlan = (ordersPerQuarter: number) => {
    if (ordersPerQuarter < 2_000) {
      setselectedPlanBusiness('On_Demand');
      setSuggestedPlan('On_Demand');
    } else if (ordersPerQuarter >= 2_000 && ordersPerQuarter < 6_000) {
      setselectedPlanBusiness('Prepaid_Basic');
      setSuggestedPlan('Prepaid_Basic');
    } else if (ordersPerQuarter >= 6_000 && ordersPerQuarter < 10_000) {
      setselectedPlanBusiness('Prepaid_Pro');
      setSuggestedPlan('Prepaid_Pro');
    } else {
      setselectedPlanBusiness('Custom_Pricing');
      setSuggestedPlan('Custom_Pricing');
    }
  };

  const getCreditAndBillilngAPICall = () => {
    getCreditAndBillilngAPI({
      sellerWorkspaceId: workspaceData.id,
    });
  };

  useEffect(() => {
    getCreditAndBillilngAPICall();
  }, []);

  useEffect(() => {
    getBusinessPlanDetailsAPI();
  }, []);

  useEffect(() => {
    if (ordersPerQuarter && ordersPerQuarter > 0) {
      handleSuggestPlan(ordersPerQuarter);
    }
  }, [ordersPerQuarter]);

  // useEffect(() => {
  //   if (getBusinessPlanDetailsAPIResponse?.isSuccess && getBusinessPlanDetailsAPIResponse?.data?.plans.length > 0) {
  //     setPlans(getBusinessPlanDetailsAPIResponse?.data?.plans || []);
  //   }
  // }, [getBusinessPlanDetailsAPIResponse]);

  return (
    <div className="plan-your-business">
      <div className="plan-your-business-container">
        <div className="plan-details-section">
          <div className="plan-details-section-item">
            <span className="primary-font-regular plan-details-section-item-top">
              Active plan - Free trial
            </span>
            <div className="primary-font-semibold plan-details-section-item-bottom">
              <span className="plan-details-section-item-bottom-text">
                On Demand
              </span>
              <GetString
                text="Active"
                className="primary-font-regular plan-details-section-item-bottom-status-active"
              />
            </div>
          </div>
          <div className="plan-details-section-item">
            <span className="primary-font-regular plan-details-section-item-top">
              Plan Valid Till
            </span>
            <span className="primary-font-semibold plan-details-section-item-bottom">
              {getCreditAndBillilngAPIResponse?.data?.planAndSubscriptionDetails
                ?.subscription?.currentTermEndsAt
                ? moment(
                    getCreditAndBillilngAPIResponse?.data
                      ?.planAndSubscriptionDetails?.subscription
                      ?.currentTermEndsAt || ''
                  ).format('DD MMM YYYY')
                : '-'}
            </span>
          </div>
          <div className="plan-details-section-item">
            <span className="primary-font-regular plan-details-section-item-top">
              Billing period
            </span>
            <span className="primary-font-semibold plan-details-section-item-bottom">
              Quarterly
            </span>
          </div>
          <div className="plan-details-section-item">
            <span className="primary-font-regular plan-details-section-item-top">
              Bill Amount
            </span>
            <span className="primary-font-semibold plan-details-section-item-bottom">
              {
                getCreditAndBillilngAPIResponse?.data
                  ?.planAndSubscriptionDetails?.subscription?.amount
              }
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
                    selectedPlanBusiness === plan.id ? 'active' : ''
                  }`}
                  onClick={() => setselectedPlanBusiness(plan.id)}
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
                      {index === 0 && (
                        <GetString
                          text="Current Plan"
                          className="currentPlan primary-font-semibold"
                        />
                      )}
                      {index !== 0 && suggestedPlan === plan?.id && (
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
                          selectedPlanBusiness === plan?.id
                            ? 'Chosse This Plan'
                            : plan?.zoButton
                        }
                        disabled={selectedPlanBusiness !== plan?.id}
                        isLoading={
                          updatePlanAPIResponse?.isLoading &&
                          selectedPlanBusiness === plan?.id
                        }
                        onClick={async (e) => {
                          // onUpdateValue('selectedPlan', plan.title);
                          // localStorage.setItem('selectedPlan', plan.title);
                          let planCode =
                            getBusinessPlanDetailsAPIResponse?.data?.plans?.find(
                              (item) => item?.name?.trim() === plan.id
                            )?.plan_code;
                          if (plan.id === 'Custom_Pricing') {
                            planCode = 'Custom_Pricing';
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
                          ...(selectedPlanBusiness === plan?.id
                            ? {
                                background:
                                  'linear-gradient(93.07deg, #32A7E8 6.97%, #8C3CFF 113.11%)',
                                color: '#fff',
                              }
                            : index === 0
                            ? {
                                background: 'transparent',
                                color: '#454545',
                                border: '1px solid #D9D9D9',
                              }
                            : { background: '#32A7E8', color: '#fff' }),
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
              defaultValue={800}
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
