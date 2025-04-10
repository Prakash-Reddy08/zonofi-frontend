import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import Button from '@mui/material/Button';
import { SVGS } from '../assets';
import './your-industry.scss'
import { RegistredScreen } from '../registred-screen/registred-screen';
import TextField from '@mui/material/TextField';
import { PlanYourBusiness } from '../plan-your-business/planYourBusiness';
import { SignUpContainer } from '../sign-up-container/sign-up-container';

interface YourIndustryProps {
    goBack: () => void;
}

const industry = [
    {
        id: 'Agricultural',
        title: 'Agricultural',
        description: 'Fertilizers, Seeds, Pesticides.',
    },
    {
        id: 'FMCG',
        title: 'FMCG',
        description: 'Diary, Food, Home Care.',
    },
    {
        id: 'Construction',
        title: 'Construction',
        description: 'Iron, Steel, Cement, Paints',
    },
    {
        id: 'Pipes',
        title: 'Pipes',
        description: 'Steel, PVC, Coper, CPVC',
    },
    {
        id: 'Oil',
        title: 'Oil',
        description: 'Packaged Cooking Oil',
    },
    {
        id: 'Electronic',
        title: 'Electronic',
        description: 'Consumer Electrical Goods',
    },
    {
        id: 'ScentsFragrances',
        title: 'Scents & Fragrances',
        description: 'Perfumes',
    },
    {
        id: 'Other',
        title: 'Other',
        description: 'Any Industry',
    },
];

export const YourIndustry: React.FC<YourIndustryProps> = ({ goBack }) => {

    const [selectedIndustry, setselectedIndustry] = useState('brand');

    const handleContinue = () => {
        console.log('Selected industry:', setPlanBusiness);
        setPlanBusiness(true);
    };

    // const [registred, setRegistred] = useState(false);

    // if (registred) {
    //     return <RegistredScreen goBack={() => setRegistred(false)} />;
    // }

    const [planBusiness, setPlanBusiness] = useState(false);

    if (planBusiness) {
        return <PlanYourBusiness goBack={() => setPlanBusiness(false)} />;
    }

    return (
        <SignUpContainer customClass="custom">
            <div className="industryDetails">
                <h2 className="primary-font-semibold seller-font-size-heading">What is your industry?</h2>
                <p className="primary-font-regular">any description here...</p>

                <div className="yourIndustry">
                    <div className="industry_sec">
                        {industry.map((ind) => (
                            <div
                                key={ind.id}
                                className={`ind_list ${selectedIndustry === ind.id ? 'active' : ''}`}
                                onClick={() => setselectedIndustry(ind.id)}
                            >
                                <span className="radio-icon">
                                    {selectedIndustry === ind.id ? (
                                        <img src={SVGS.RadioCheckedIcon} width={24} height={24} />
                                    ) : (
                                        <img src={SVGS.RadioUncheckIcon} width={24} height={24} />
                                    )}
                                </span>
                                <div>
                                    <h3>{ind.title}</h3>
                                    <p>{ind.description}</p>
                                </div>
                            </div>
                        ))}
                        {selectedIndustry === 'Other' && (
                            <div className='specifyInd'>
                                <TextField
                                    fullWidth
                                    variant="outlined"
                                    placeholder="Specify your industry"
                                    size="small"
                                />
                            </div>
                        )}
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
                        label="Register"
                        endIcon={
                            <span style={{ display: 'flex', alignItems: 'center' }}>
                                <img src={SVGS.ArrowRight} width={20} height={20} className="ArrowRight" />
                            </span>
                        }
                        onClick={handleContinue}
                        className="sign-up-now-btn"
                    />
                </div>
            </div>
        </SignUpContainer>
    );
};
