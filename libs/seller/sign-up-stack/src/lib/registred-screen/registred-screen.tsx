import React, { useState } from 'react';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import Button from '@mui/material/Button';
import { SVGS } from '../assets';
import './registred-screen.scss'
import { SignUpContainer } from '../sign-up-container/sign-up-container';

interface RegistredScreenProps {
    goBack: () => void;
}

export const RegistredScreen: React.FC<RegistredScreenProps> = ({ goBack }) => {

    const [selectedRegistred, setselectedRegistred] = useState();

    const handleContinue = () => {
        console.log('Selected industry:', selectedRegistred);
        // Proceed with next screen
    };

    return (
        <SignUpContainer customClass="custom">
            <div className="registredScreen">
                <div className="registred">
                    <img src={SVGS.RegistredImage} width={130} height={129} />
                </div>
                <div className='reg_mid_sec'>
                    <h2 className="primary-font-semibold">Welcome Agri Tech Pvt Ltd. 🙏</h2>
                    <p className="primary-font-regular">You signed up as a seller! Now you can use India's best
                        WhatsApp selling app. Enjoy!</p>
                </div>

                <div className="details_bottomSec">
                    <ZoButton
                        label="Launch ZöTok"
                        endIcon={
                            <span style={{ display: 'flex', alignItems: 'center' }}>
                                <img src={SVGS.RightArrowIcon} width={20} height={21} className="ArrowRight" />
                            </span>
                        }
                        onClick={handleContinue}
                        className="sign-up-now-btn register"
                    />
                </div>
            </div>
        </SignUpContainer>
    );
};
