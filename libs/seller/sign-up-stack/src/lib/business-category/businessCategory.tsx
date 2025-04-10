import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import Button from '@mui/material/Button';
import { SVGS } from '../assets';
import './businessCategory.scss'
import { YourIndustry } from '../your-industry/your-industry';
import { SignUpContainer } from '../sign-up-container/sign-up-container';

interface BusinessCategoryProps {
    goBack: () => void;
}

const categories = [
    {
        id: 'brand',
        icon: SVGS.BrandManufacturerIcon,
        title: 'Brands/Manufacturer',
        description:
            'You produce goods or own a brand and want to distribute them through a channel of distributors or retailers.',
    },
    {
        id: 'distributor',
        icon: SVGS.DistributionIcon,
        title: 'Distributor/Wholesaler',
        description:
            'You buy in bulk from manufacturers and supply products to retailers or smaller distributors.',
    },
    {
        id: 'retailer',
        icon: SVGS.RetailerIcon,
        title: 'Retailer',
        description:
            'You sell products directly to end customers through a physical or online store.',
    },
];

export const BusinessCategory: React.FC<BusinessCategoryProps> = ({ goBack }) => {

    const [selectedCategory, setSelectedCategory] = useState('brand');

    const [yourIndustry, setYourIndustry] = useState(false);

    if (yourIndustry) {
        return <YourIndustry goBack={() => setYourIndustry(false)} />;
    }

    return (
        <SignUpContainer customClass="custom">
            <div className="businessDetails">
                <h2 className="primary-font-semibold seller-font-size-heading">What is your business category?</h2>
                <p className="primary-font-regular">Select the option that best describes your business type.</p>

                <div className="businessCategory">
                    <div className="category_sec">
                        {categories.map((cat) => (
                            <div
                                key={cat.id}
                                className={`cat_list ${selectedCategory === cat.id ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat.id)}
                            >
                                <span className="radio-icon">
                                    {selectedCategory === cat.id ? (
                                        <img src={SVGS.RadioCheckedIcon} width={24} height={24} />
                                    ) : (
                                        <img src={SVGS.RadioUncheckIcon} width={24} height={24} />
                                    )}
                                </span>
                                <span className="icon">
                                    <img src={cat.icon} width={48} height={48} />
                                </span>
                                <div>
                                    <h3>{cat.title}</h3>
                                    <p>{cat.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="details_bottomSec">
                    <Button className="backbutton" variant="text" onClick={goBack}>
                        <span>
                            <img src={SVGS.ArrowLeft} width={20} height={20} className="ArrowLeft" />
                        </span>{' '}
                        Back
                    </Button>
                    <ZoButton
                        label="Continue"
                        endIcon={
                            <span style={{ display: 'flex', alignItems: 'center' }}>
                                <img src={SVGS.ArrowRight} width={20} height={20} className="ArrowRight" />
                            </span>
                        }
                        onClick={() => setYourIndustry(true)}
                        className="sign-up-now-btn"
                    />
                </div>
            </div>
        </SignUpContainer>
    );
};
