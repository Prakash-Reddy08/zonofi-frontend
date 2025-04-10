import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import Button from '@mui/material/Button';
import { SVGS } from '../assets';
import './contactDetailsScreen.scss'
import { BusinessCategory } from '../business-category/businessCategory';
import { SignUpContainer } from '../sign-up-container/sign-up-container';

interface ContactDetailsScreenProps {
    goBack: () => void;
}

export const ContactDetailsScreen: React.FC<ContactDetailsScreenProps> = ({ goBack }) => {
    const [contactName, setContactName] = useState('');
    const [emailId, setEmailId] = useState('');

    const [contactNameError, setContactNameError] = useState('');
    const [emailIdError, setEmailIdError] = useState('');

    const validate = () => {
        let isValid = true;

        // Contact Name: required + alphabetic only
        if (!contactName.trim()) {
            setContactNameError('This field is required.');
            isValid = false;
        } else if (!/^[a-zA-Z\s]+$/.test(contactName)) {
            setContactNameError('Only letters and spaces allowed');
            isValid = false;
        } else {
            setContactNameError('');
        }

        // Email: required + valid format
        if (!emailId.trim()) {
            setEmailIdError('This field is required.');
            isValid = false;
        } else if (!/^\S+@\S+\.\S+$/.test(emailId)) {
            setEmailIdError('Enter a valid email ID');
            isValid = false;
        } else {
            setEmailIdError('');
        }

        return isValid;
    };

    const handleContinue = () => {
        if (validate()) {
            console.log('Continue with contact details');
            setBusinessCategory(true);
        }
    };

    const [businessCategory, setBusinessCategory] = useState(false);

    if (businessCategory) {
        return <BusinessCategory goBack={() => setBusinessCategory(false)} />;
    }

    return (
        <SignUpContainer customClass="custom">
            <div className="contact-details-screen">
                <h2 className="primary-font-semibold seller-font-size-heading">Contact Details</h2>
                <p className="primary-font-regular">Any description here...</p>

                <div className="contact-details-section">
                    <h3 className="primary-font-semibold">Contact Details</h3>
                    <div className="info-block">
                        <span className='PhoneIcon'>
                            <img
                                src={SVGS.PhoneIcon}
                                width={20}
                                height={20}
                                className="PhoneIcon"
                            />
                        </span>
                        <div className='contactInfo'>
                            <label>Mobile Number</label>
                            <p className="primary-font-regular">+91 76638 23723 <span className='icon' style={{ marginLeft: '2px' }}><img
                                src={SVGS.SuccessTick}
                                width={20}
                                height={20}
                                className="SuccessTick"
                            /></span></p>
                        </div>
                    </div>
                    <div className='input_sec'>
                        <div>
                            <ZoInputText
                                title="Contact Name"
                                required={true}
                                placeholder="Placeholder"
                                name=""
                                startAdornment={<span className='icon'>
                                    <img
                                        src={SVGS.UserIcon}
                                        width={20}
                                        height={20}
                                        className="UserIcon"
                                    />
                                </span>}
                                value={contactName}
                                onBlur={() => { }}
                                inputFieldProps={{
                                    value: contactName,
                                    onChange: (e: { target: { value: string; }; }) => setContactName(e.target.value),
                                }}
                            />
                            {contactNameError && <div className='contactErrorMsg'>
                                <span className='icon'>
                                    <img
                                        src={SVGS.ErrorIcon}
                                        width={16}
                                        height={16}
                                        className="ErrorIcon"
                                    />
                                </span>
                                {contactNameError} </div>}
                        </div>
                        <div>
                            <ZoInputText
                                title="Email Id"
                                required={true}
                                placeholder="Placeholder"
                                name=""
                                startAdornment={<span className='icon'>
                                    <img
                                        src={SVGS.EmailIcon}
                                        width={20}
                                        height={20}
                                        className="EmailIcon"
                                    />
                                </span>}
                                value={emailId}
                                onBlur={() => { }}
                                inputFieldProps={{
                                    value: emailId,
                                    onChange: (e: { target: { value: string; }; }) => setEmailId(e.target.value),
                                }}
                            />
                            {emailIdError && <div className='contactErrorMsg'>
                                <span className='icon'>
                                    <img
                                        src={SVGS.ErrorIcon}
                                        width={16}
                                        height={16}
                                        className="ErrorIcon"
                                    />
                                </span>
                                {emailIdError} </div>}
                        </div>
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
                        onClick={handleContinue}
                        className="sign-up-now-btn"
                    />
                </div>
            </div>
        </SignUpContainer>
    );
};
