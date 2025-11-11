import React from 'react';
import './policyScreen.scss';
import parse from 'html-react-parser';
import { SHARED_SVGS } from '@zonofi/shared';

const ContactUs = () => {
  return (
    <div className="prose max-w-none" style={{ width: '100%' }}>
      <div className="policyPage primary-font-regular">
        <h1>Contact Us</h1>
        <div className="content_sec_contactus">
          <p>
            <label>Email ID</label>
            <span className="col">:</span>
            <span className="link">
              <a target="_blank" href="mailto:hi@zotok.ai">
                hi@zotok.ai
              </a>
            </span>
          </p>
          <p>
            <label className="flex items-center">
              Whatsapp
              <img src={SHARED_SVGS.WhatsAppIcon} width={24} height={24} />
            </label>
            <span className="col">:</span> <span>6301144640</span>
          </p>
          <p className="addressSec" style={{ alignItems: 'start' }}>
            <label>Address</label>
            <span className="col">:</span>
            <span className="" style={{ maxWidth: '360px' }}>
              Survey 37, Kapil Kavuri Hub, Level 4, no.144, Financial District,
              Nanakramguda, Hyderabad, Telangana 500032
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
