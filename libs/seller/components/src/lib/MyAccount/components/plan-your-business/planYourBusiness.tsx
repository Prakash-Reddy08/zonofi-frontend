import React, { useEffect, useState } from 'react';
import { ZoButton } from '@zonofi/zo-components';
import './planYourBusiness.scss';
import { useLazyGetBusinessPlanDetailsQuery } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
// import { ErrorToast } from '../components';

interface PlanYourBusinessProps {
  onSelect: (planCode: string) => void;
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
    zoButton: 'Buy Now',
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
  //   onError,
  //   errorObj,
  //   closeErrorToast,
}) => {
  const [selectedPlanBusiness, setselectedPlanBusiness] = useState<
    string | undefined
  >(undefined);
  const [getBusinessPlanDetailsAPI, getBusinessPlanDetailsAPIResponse] =
    useLazyGetBusinessPlanDetailsQuery();
  useEffect(() => {
    getBusinessPlanDetailsAPI();
  }, []);

  //   useEffect(() => {
  //     if (getBusinessPlanDetailsAPIResponse?.isError) {
  //       onError();
  //     }
  //   }, [getBusinessPlanDetailsAPIResponse]);
  //   console.log('errorObj: ', errorObj);
  return (
    <div className="planYourBusiness">
      <div className="business_sec">
        <h2 className="primary-font-semibold">
          Simple Pricing. One Product. Unlimited Users.
        </h2>
        <p className="primary-font-regular">
          Pay for WhatsApp messages directly to Meta based on usage - we don’t
          profit from your messaging. Our pricing is tied to the orders our
          product generates. <br />
          We succeed only when you do!
        </p>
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
                  <div className="titlePlan">
                    <h3 className="primary-font-bold">{plan.title}</h3>
                    {plan.titlePlan && <h4>{plan.titlePlan}</h4>}
                  </div>
                  <div className="priceSection">
                    <p className="price primary-font-semibold">
                      {plan.price}{' '}
                      {plan.priceText && <span>{plan.priceText}</span>}
                    </p>
                    {plan.mrp && <p className="mrp">{plan.mrp}</p>}
                  </div>
                  <p className="desc">
                    {plan.contentBold && <strong>{plan.contentBold}</strong>}
                    {plan.content}
                  </p>
                  {plan.zoButton && (
                    <ZoButton
                      label={plan.zoButton}
                      onClick={(e) => {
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
                          onSelect(planCode);
                        }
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
      <div className="bottom_content">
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

      {/* <ErrorToast
        isError={errorObj.isError}
        errorMsg={errorObj.errorMsg}
        onClose={closeErrorToast}
      /> */}
    </div>
  );
};
