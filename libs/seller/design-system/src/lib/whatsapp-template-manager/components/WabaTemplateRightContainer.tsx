import React, { useContext } from 'react'
import { globalStyles, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Button } from '@mui/material';


export const WabaTemplateRightContainer: React.FC = () => {
    const currentTheme = useContext(ThemeContext);
    const { theme } = currentTheme;
    return (
        <div className='waba_tempContent' style={{ fontFamily: theme.fontConfig.regular.fontFamily }}>
            <h3>Template View</h3>
            <div className="contentsection">
                <span className='wabaImg'>
                    <img
                        src={SHARED_SVGS.FrameImage}
                        alt="Uploaded"
                        style={{
                            width: '100%',
                            height: '100%',
                            borderRadius: 16,
                        }}
                    />
                </span>
                <ul>
                    <li>You have created a draft order, Here is the estimation for your order</li>
                    <li>Aashirvad Mirchi Powder" with 10 quantities are added to the order.</li>
                    <li className='totalV'>
                        <span>📦 Total SKUs: 2</span>
                        <span>💰 Total Order Value: 3</span>
                        <span> 💳 Net Order Value: 4</span>
                    </li>
                    <li className='regards'>
                        <span>Team,</span>
                        <span className='name'>Waghmare</span>
                    </li>
                    <li className='timing'>12:34 PM</li>
                </ul>
                <div className="ftSection">
                    <Button
                        variant="text"
                        className="ReviewModify"
                        style={{ fontFamily: theme.fontConfig.regular.fontFamily, color:'#32A7E8', fontSize:'14px', fontWeight:600, borderBottom:'1px solid #d9d9d9', padding:0, margin:0, lineHeight:'50px', textTransform:'capitalize' }}
                    >
                       Review and Modify Order
                    </Button>
                    <Button
                        variant="text"
                        className="IConfirm"
                        style={{ fontFamily: theme.fontConfig.regular.fontFamily, color:'#32A7E8', fontSize:'14px', fontWeight:600, padding:0, margin:0, lineHeight:'50px', textTransform:'capitalize' }}
                    >
                       I Confirm
                    </Button>
                </div>

            </div>
        </div>
    )
}