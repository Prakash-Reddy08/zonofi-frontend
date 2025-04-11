import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import Button from '@mui/material/Button';
import { SVGS } from '../assets';

interface ContactDetailsScreenProps {
    goBack: () => void;
    goForward: () => void;
}

export const ContactDetailsScreen: React.FC<ContactDetailsScreenProps> = ({ goBack, goForward }) => {

    const [showContactDetails, setShowContactDetails] = useState(false);

    if (showContactDetails) {
        return (
            <ContactDetailsScreen
                goBack={() => setShowContactDetails(false)}
                goForward={() => console.log('Next screen from contact details')}
            />
        );
    }

    return (
        <div className="contact-details-screen">
            <h2 className="primary-font-semibold seller-font-size-heading">Contact Details</h2>
            <p className="primary-font-regular">Any description here...</p>

            <div className="contact-details-section">
                <h3 className="primary-font-semibold">Contact Details</h3>
                <div className="info-block">
                    <label>Mobile Number</label>
                    <p className="primary-font-regular">+91 76638 23723</p>
                </div>

                <ZoInputText
                    title="Contact Name*"
                    placeholder="Placeholder"
                    name=""
                    value=""
                    onBlur={() => { }}
                    inputFieldProps={{
                        value: '',
                        onChange: () => { },
                    }}
                />
                <ZoInputText
                    title="Email Id*"
                    placeholder="Placeholder"
                    name=""
                    value=""
                    onBlur={() => { }}
                    inputFieldProps={{
                        value: '',
                        onChange: () => { },
                    }}
                />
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
                    onClick={goForward}
                    className="sign-up-now-btn"
                />
            </div>
        </div>
    );
};
