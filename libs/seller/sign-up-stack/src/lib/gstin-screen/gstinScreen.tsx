import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { SVGS } from '../assets';
import { CompanyDetailsScreen } from '../company-details-screen/companyDetailsScreen';


interface GstinScreenProps {
    gstin: string;
    setGstin: (val: string) => void;
}

export const GstinScreen: React.FC<GstinScreenProps> = ({ gstin, setGstin }) => {
    const [showCompanyDetails, setShowCompanyDetails] = useState(false);

    if (showCompanyDetails) {
        return <CompanyDetailsScreen goBack={() => setShowCompanyDetails(false)} />;
      }

      
    return (
        <div className="gstin_screen">
            <div className="sign-up-now-heading">
                <span className="primary-font-semibold seller-font-size-heading">
                    Let's get you registered!
                </span>
                <span className="primary-font-regular">
                    We noticed you aren't registered as a seller yet. Please enter
                    your GSTIN so we can verify your details.
                </span>
            </div>
            <div className="sign-up-now-inputs">
                <ZoInputText
                    title={'GSTIN'}
                    name={'gstin'}
                    required={true}
                    value={gstin}
                    onBlur={() => { }}
                    inputFieldProps={{
                        name: 'gstin',
                        value: gstin,
                        onChange: (e: { target: { value: string } }) => {
                            const regex = /^[0-9A-Z]{0,15}$/;
                            if (regex.test(e.target.value)) {
                                setGstin(e.target.value);
                            }
                        },
                        maxLength: 15,
                    }}
                    endAdornment={
                        <span className="text-gray-500"> {gstin.length}/15 </span>
                    }
                />
                <p className="sellerProfile">
                    <img
                        src={SVGS.InfoIcon}
                        width={16}
                        height={16}
                        className="InfoIcon"
                    />
                    We use your GSTIN to fetch your business information and set up
                    your seller profile.
                </p>
                <ZoButton
                    // onClick={() => console.log('Validate GSTIN:', gstin)}
                    onClick={() => setShowCompanyDetails(true)}
                    isLoading={false}
                    label={'Validate GSTIN'}
                    className="sign-up-now-btn"
                    disabled={gstin.length !== 15}
                />
                <span className="dontGstin primary-font-semibold">
                    I don't have GSTIN{' '}
                    <a className="fillform">
                        Fill Form{' '}
                        <img
                            src={SVGS.RightArrow}
                            width={16}
                            height={16}
                            className="rightarrow"
                        />
                    </a>
                </span>
            </div>
        </div>
    );
};
