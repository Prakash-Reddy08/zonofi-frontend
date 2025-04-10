import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import Button from '@mui/material/Button';
import { SVGS } from '../assets';
import './planYourBusiness.scss'

interface PlanYourBusinessProps {
    goBack: () => void;
}

const plans = [
    {
        title: 'On Demand',
        price: '₹0/quarter',
        content: 'You only pay when you receive an order. Ideal for businesses just starting out or with unpredictable sales volume.',
    },
    {
        title: 'Basic - Prepaid',
        price: '₹20,000/quarter',
        content: 'Includes 1000 orders per quarter. Perfect for growing businesses. Prepay and enjoy reduced per-order rates with added credit benefits.',
    },
    {
        title: 'Pro - Prepaid',
        price: '₹100,000/quarter',
        content: 'Includes 6600 orders per quarter. Ideal for high-volume businesses. Get the best value with bulk order handling and high credit inclusion.',
    },
    {
        title: 'Enterprise',
        price: 'Custom Pricing',
        content: 'For large businesses needing advanced services, personalized solutions, and large-scale execution.',
    },
];


export const PlanYourBusiness: React.FC<PlanYourBusinessProps> = ({ goBack }) => {

    const [selectedPlanBusiness, setselectedPlanBusiness] = useState<string | undefined>(undefined);

    const handleContinue = () => {
        console.log('Selected industry:', selectedPlanBusiness);
        // Proceed with next screen
    };

    return (
        <div className="planYourBusiness">
            <div className='business_sec'>
                <h2 className="primary-font-semibold">Level up your account and gain access ✨</h2>
                <p className="primary-font-regular">Choose a plan that matches your business needs — from zero upfront cost with On Demand, to high-volume efficiency with Pro and Enterprise.
                    Power up with WhatsApp credits, services support, and unbeatable per-order pricing!</p>
            </div>

            <div className="details_plan_sec primary-font-regular">
                <div className='list'>
                    <div className="plan-grid">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className={`plan_card ${selectedPlanBusiness === plan.title ? 'active' : ''}`}
                                onClick={() => setselectedPlanBusiness(plan.title)}
                            >
                                <h3>{plan.title}</h3>
                                <p className="price">{plan.price}</p>
                                <p className="desc">{plan.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
                {/* <ZoButton
                    label="Launch ZöTok"
                    endIcon={
                        <span style={{ display: 'flex', alignItems: 'center' }}>
                            <img src={SVGS.RightArrowIcon} width={20} height={21} className="ArrowRight" />
                        </span>
                    }
                    onClick={handleContinue}
                    className="sign-up-now-btn planBusiness"
                /> */}
            </div>
            <div className='bottom_content'>
                Optional Services* for master data preparation, integration testing, campaign designs, data analysis etc.: ₹2000/ manday online from Partners@ZöTok
            </div>
        </div>
    );
};