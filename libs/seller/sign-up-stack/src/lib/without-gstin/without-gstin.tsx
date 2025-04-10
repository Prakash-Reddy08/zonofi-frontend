import React, { useState } from 'react';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import './without-gstin.scss';
import { SVGS } from '../assets';
import Button from '@mui/material/Button';
import { ContactDetailsScreen } from '../contact-details-screen/contactDetailsScreen'
import { SignUpContainer } from '../sign-up-container/sign-up-container';

interface WithoutGstinProps {
    goBack: () => void;
}

export const WithoutGstin: React.FC<WithoutGstinProps> = ({ goBack }) => {
    const [tradeName, setTradeName] = useState('');
    const [companyName, setCompanyName] = useState('');

    const [isEditingAddress, setIsEditingAddress] = useState(false);
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('Hyderabad');
    const [state, setState] = useState('Telangana');
    const [pinCode, setPinCode] = useState('');

    const [showContactDetails, setShowContactDetails] = useState(false);

    if (showContactDetails) {
        return <ContactDetailsScreen goBack={() => setShowContactDetails(false)} />;
    }

    return (
        <SignUpContainer customClass="custom">
            <div className="without_gstin">
                <h2 className="primary-font-semibold seller-font-size-heading">
                    Company Details
                </h2>
                <p className="primary-font-regular">
                    Any description here...
                </p>
                <div className='detailsSection'>
                    <div className='detailstop_sec'>
                        <h3 className="primary-font-semibold">Details</h3>
                    </div>
                    <div className='detailsTrade_sec'>
                        <ZoInputText
                            title="Company Name"
                            placeholder="Enter Company Name"
                            required={true}
                            value={companyName}
                            onBlur={() => { }}
                            inputFieldProps={{
                                value: companyName,
                                onChange: (e: { target: { value: string; }; }) => setCompanyName(e.target.value),
                            }} name={''} />
                    </div>
                    <div className='detailsTrade_sec'>
                        <ZoInputText
                            title="Trade Name"
                            placeholder="Enter Trade name"
                            value={tradeName}
                            onBlur={() => { }}
                            startAdornment={
                                <span>
                                    <img
                                        src={SVGS.TradeIcon}
                                        width={20}
                                        height={20}
                                        className="TradeIcon"
                                    />
                                </span>
                            }
                            inputFieldProps={{
                                value: tradeName,
                                onChange: (e: { target: { value: string; }; }) => setTradeName(e.target.value),
                            }} name={''} />
                    </div>
                    <div className='detailAddress_sec'>
                        <div className='headingSec'>
                            <h3 className="primary-font-semibold">Company Address</h3>
                        </div>
                        <div className='editableAddressSection'>
                            <div className='editaddres_top'>
                                <ZoInputText
                                    placeholder="5th floor, Cross Street 1, Whitefields, Hitech City"
                                    value={address}
                                    title="Address"
                                    startAdornment={<span className='icon'>
                                        <img
                                            src={SVGS.Location}
                                            width={20}
                                            height={20}
                                            className="Location"
                                        />
                                    </span>}
                                    onBlur={() => { }}
                                    inputFieldProps={{
                                        value: address,
                                        onChange: (e: { target: { value: string } }) => setAddress(e.target.value),
                                    }}
                                    name=""
                                />
                            </div>
                            <div className='editaddress_bottom'>
                                <ZoSelect
                                    title="City"
                                    value={city}
                                    placeholder=''
                                    onSelectValue={(val: string) => setCity(val)}
                                    options={[
                                        { label: 'Hyderabad', value: 'Hyderabad' },
                                        { label: 'Bangalore', value: 'Bangalore' },
                                        { label: 'Mumbai', value: 'Mumbai' },
                                        { label: 'Chennai', value: 'Chennai' },
                                    ]}
                                />
                                <ZoSelect
                                    title="State"
                                    value={state}
                                    placeholder=''
                                    onSelectValue={(val: string) => setState(val)}
                                    options={[
                                        { label: 'Telangana', value: 'Telangana' },
                                        { label: 'Karnataka', value: 'Karnataka' },
                                        { label: 'Maharashtra', value: 'Maharashtra' },
                                        { label: 'Tamil Nadu', value: 'Tamil Nadu' },
                                    ]}
                                />
                                <ZoInputText
                                    title="Pin Code"
                                    placeholder="500081"
                                    value={pinCode}
                                    onBlur={() => { }}
                                    inputFieldProps={{
                                        value: pinCode,
                                        onChange: (e: { target: { value: string } }) => {
                                            const newValue = e.target.value;
                                            if (/^\d{0,6}$/.test(newValue)) {
                                                setPinCode(newValue);
                                            }
                                        },
                                    }}
                                    endAdornment={
                                        <span className="text-gray-500"> {pinCode.length}/6 </span>
                                    }
                                    name=""
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='details_bottomSec'>
                    <Button className='backbutton' variant="text" onClick={goBack}>
                        <span>
                            <img
                                src={SVGS.ArrowLeft}
                                width={20}
                                height={20}
                                className="ArrowLeft"
                            />
                        </span> Back
                    </Button>
                    <ZoButton
                        label="Continue"
                        endIcon={<span style={{ display: 'flex', alignItems: 'center' }}>
                            <img
                                src={SVGS.ArrowRight}
                                width={20}
                                height={20}
                                className="ArrowRight"
                            />
                        </span>}
                        // onClick={() => console.log('Continue with company details')}
                        onClick={() => setShowContactDetails(true)}
                        className="sign-up-now-btn"
                    />
                </div>
            </div>
        </SignUpContainer>
    );
};
