import React from 'react'
import './SuccessMsg.scss'
import {SVGS} from '@zonofi/zono-money-design-system'
export const SuccessMsg = () => {
  return (
    <div className='success-top-container'>
      <div className='success-msg-container'>
        <img src={SVGS?.SuccessfulKycMsgIcon} alt="successMsg" />
        <p className='success-heading'>KYC Completed Successfully</p>
        <p>
          आपके KYC विवरण जमा करने के लिए धन्यवाद! हम आपके विवरण की समीक्षा कर
          रहे हैं। इस बीच, ग्रामोफोन के 🌟 Bestsellers और 💥 Exclusive Offers
          देखें!
        </p>
        <button type="button" className='success-gst-button'> View Catalog</button>
      </div>
      <button type='button' className='back-to-whatsapp'>Back to Whatsapp</button>
    </div>
  );
};
