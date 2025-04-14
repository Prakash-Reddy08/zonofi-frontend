import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import Button from '@mui/material/Button';
import { SVGS } from '../assets';
import './your-industry.scss';
import { RegistredScreen } from '../registred-screen/registred-screen';
import TextField from '@mui/material/TextField';
import { PlanYourBusiness } from '../plan-your-business/planYourBusiness';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
import { SellerDetails, SellerDetailsIndustry } from '@zonofi/seller-rtk-store';

interface YourIndustryProps {
  goBack: () => void;
  setPlanBusiness: (val: boolean) => void;
  onRegister: () => void;
  sellerDetails: SellerDetails;
  onUpdateValue: (key: string, value: string) => void;
}

const industry = [
  {
    id: SellerDetailsIndustry.AGRICULTURE,
    title: 'Agricultural',
    description: 'Fertilizers, Seeds, Pesticides.',
  },
  {
    id: SellerDetailsIndustry.FMCG,
    title: 'FMCG',
    description: 'Diary, Food, Home Care.',
  },
  {
    id: SellerDetailsIndustry.CONSTRUCTION,
    title: 'Construction',
    description: 'Iron, Steel, Cement, Paints',
  },
  {
    id: SellerDetailsIndustry.PIPES,
    title: 'Pipes',
    description: 'Steel, PVC, Coper, CPVC',
  },
  {
    id: SellerDetailsIndustry.OIL,
    title: 'Oil',
    description: 'Packaged Cooking Oil',
  },
  {
    id: SellerDetailsIndustry.ELECTRONICS,
    title: 'Electronic',
    description: 'Consumer Electrical Goods',
  },
  {
    id: SellerDetailsIndustry.SCENTS_AND_FRAGRANCES,
    title: 'Scents & Fragrances',
    description: 'Perfumes',
  },
  {
    id: SellerDetailsIndustry.OTHERS,
    title: 'Other',
    description: 'Any Industry',
  },
];

export const YourIndustry: React.FC<YourIndustryProps> = ({
  goBack,
  setPlanBusiness,
  onRegister,
  onUpdateValue,
  sellerDetails,
}) => {
  // const [registred, setRegistred] = useState(false);

  // if (registred) {
  //     return <RegistredScreen goBack={() => setRegistred(false)} />;
  // }

  return (
    <SignUpContainer customClass="custom">
      <div className="industryDetails">
        <h2 className="primary-font-semibold seller-font-size-heading">
          What is your industry?
        </h2>
        <p className="primary-font-regular">any description here...</p>

        <div className="yourIndustry">
          <div className="industry_sec">
            {industry.map((ind) => (
              <div
                key={ind.id}
                className={`ind_list ${
                  sellerDetails?.industry === ind.id ? 'active' : ''
                }`}
                onClick={() => onUpdateValue('industry', ind.id)}
              >
                <span className="radio-icon">
                  {sellerDetails?.industry === ind.id ? (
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
            {sellerDetails?.industry === SellerDetailsIndustry.OTHERS && (
              <div className="specifyInd">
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
              <img
                src={SVGS.ArrowLeft}
                width={20}
                height={20}
                className="ArrowLeft"
              />
            </span>{' '}
            Back
          </Button>
          <ZoButton
            label="Register"
            endIcon={
              <span style={{ display: 'flex', alignItems: 'center' }}>
                <img
                  src={SVGS.ArrowRight}
                  width={20}
                  height={20}
                  className="ArrowRight"
                />
              </span>
            }
            onClick={onRegister}
            // onClick={handleContinue}
            className="sign-up-now-btn"
          />
        </div>
      </div>
    </SignUpContainer>
  );
};
