import React, { useState } from 'react';
import { ZoButton, ZoInputText, ZoSelect } from '@zonofi/zo-components';
import './companyDetailsScreen.scss';
import { SVGS } from '../assets';
import Button from '@mui/material/Button';
import { ContactDetailsScreen } from '../contact-details-screen/contactDetailsScreen'
import { SignUpContainer } from '../sign-up-container/sign-up-container';

interface CompanyDetailsScreenProps {
    goBack: () => void;
}

export const CompanyDetailsScreen: React.FC<CompanyDetailsScreenProps> = ({ goBack }) => {
    const [tradeName, setTradeName] = useState('');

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
            <div className="company-details-screen">
                <h2 className="primary-font-semibold seller-font-size-heading">
                    Company Details
                </h2>
                <p className="primary-font-regular">
                    Any description here...
                </p>
                <div className='detailsSection'>
                    <div className='detailstop_sec'>
                        <h3 className="primary-font-semibold">Details</h3>
                        <div className="company-details-grid">
                            <div className="company-detail-item">
                                <span className='icon'>
                                    <img
                                        src={SVGS.CompanyNameIcon}
                                        width={20}
                                        height={20}
                                        alt="Company Icon"
                                    />
                                </span>
                                <div className='content'>
                                    <label>Company Name</label>
                                    <p>Agri Tech Pvt Ltd.</p>
                                </div>
                            </div>
                            <div className="company-detail-item">
                                <span className='icon'>
                                    <img
                                        src={SVGS.GstinIcon}
                                        width={20}
                                        height={20}
                                        className="GstinIcon"
                                    />
                                </span>
                                <div className='content'>
                                    <label>GSTIN</label>
                                    <p>36UIZFA1048Z5Z6 <img
                                        src={SVGS.SuccessTick}
                                        width={20}
                                        height={20}
                                        className="SuccessTick"
                                    /></p>
                                </div>
                            </div>
                            <div className="company-detail-item">
                                <span className='icon'>
                                    <img
                                        src={SVGS.CalendarIcon}
                                        width={20}
                                        height={20}
                                        className="CalendarIcon"
                                    />
                                </span>
                                <div className='content'>
                                    <label>Valid Till</label>
                                    <p>01/12/2026</p>
                                </div>
                            </div>
                        </div>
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
                        <span className='tradeContent'><span>
                            <img
                                src={SVGS.Info}
                                width={20}
                                height={20}
                                className="Info"
                            />
                        </span>Example: Registered name is “abc” but the brand name can be “xyz”.</span>
                    </div>
                    <div className='detailAddress_sec'>
                        <div className='headingSec'>
                            <h3 className="primary-font-semibold">Company Address</h3>
                            {!isEditingAddress && (
                                <Button
                                    className='editbutton'
                                    variant="text"
                                    onClick={() => setIsEditingAddress(true)}
                                >
                                    Edit
                                </Button>
                            )}
                        </div>

                        {!isEditingAddress ? (
                            <div className='addressSection'>
                                <span className='icon'>
                                    <img
                                        src={SVGS.Location}
                                        width={20}
                                        height={20}
                                        className="Location"
                                    />
                                </span>
                                <div className='content'>
                                    <label>Address</label>
                                    <p className="primary-font-regular">
                                        5th floor, Cross Street 1, Whitefields, Hitech City, Hyderabad, Telangana - 500 081
                                    </p>
                                </div>
                            </div>
                        ) : (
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
                        )}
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
