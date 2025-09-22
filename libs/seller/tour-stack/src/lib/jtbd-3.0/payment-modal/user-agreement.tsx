// import * as React from 'react';
import React, { useEffect } from 'react';
import './user-agreement.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { SelectedScreen } from './hooks/use-payment-modal';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { ALL_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { Checkbox } from '@mui/material';
import { useState } from 'react';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';

interface IUserAgreementProps {
  setCurrentScreen: React.Dispatch<React.SetStateAction<SelectedScreen>>;
  isPaymentScreen?: boolean;
  handleSignAgreement: (data: { name: string; email: string }) => void;
}

const TERMS_AND_CONDITIONS = [
  {
    heading: '1. General Acceptance',
    content: (
      <ul style={{ margin: 0, padding: '5px 30px' }}>
        <li>
          By using the ZoTok platform, you agree to abide by the General Terms &
          Conditions and Privacy Policy available at: 🔗
          https://www.zotok.ai/termsandconditions. These terms are subject to
          updates, and continued usage of the platform implies acceptance of any
          modifications. The Terms and Conditions supersede any other
          communication or agreement, verbal or otherwise. Some of the key terms
          and conditions are explained below - however, kindly review the entire
          document for detailed interpretation of the Terms of Use.
        </li>
      </ul>
    ),
  },
  {
    heading: '2. Licensing and Usage',
    content: (
      <ul style={{ margin: 0, padding: '5px 30px' }}>
        <li>
          The product is available for unlimited number of users, unlimited
          number of customers with unlimited upgrades, modules and features,
          available at any point of time during the period of paid product
          usage. ZoTok reserves the right to add, improve or remove features
          depending on the product roadmap with sufficient communication
          regarding the same.
        </li>
      </ul>
    ),
  },
  {
    heading: '3. Definitions',
    content: (
      <ul style={{ margin: 0, padding: '5px 30px' }}>
        <li>
          Monthly platform fee comprises the minimum monthly fee applicable for
          the product. The monthly platform fee includes unlimited license to
          the product together a maximum number of monthly active customers.
        </li>
        <li>
          An Monthly Active Customer is anyone where the ZoTok- registered WABA
          number has sent any automated message or who has sent an inbound
          message to the WABA number and falls under the fair use policy. In an
          event the number of monthly active customers exceeds the monthly plan,
          you can top up your account with additional credits at ₹10/ active
          customer.
        </li>
        <li>
          A Conversation is considered any WhatsApp inbound or outbound
          communication with a customer within a 24 hour window, including but
          not limited to automatic bot responses, order confirmations, invoice
          sharing, customer queries, payment reminders etc. A marketing
          broadcast message is not counted as a Conversation. As a fair use
          policy, an average of 5 conversations per Monthly Active Customer is
          allowed, after which additional Active Customer is billed for.
        </li>
        <li>
          An Order is defined as any order received in the platform through any
          of the ordering sources, including salesman orders, campaign orders,
          customers self order etc. Each order can have unlimited customer
          conversations, invoices, payments, ERP communications and associated
          transactions.
        </li>
        <li>
          WhatsApp Messaging Charges includes communication expenses related to
          the Order-to-Cash process and business reports paid to Meta for
          Service Messages, Utility Messages and Marketing Messages. These
          charges vary as per Meta policies and can be viewed directly on the
          Online Account and are paid on actuals.
        </li>
      </ul>
    ),
  },
  {
    heading: '4. Payment Terms',
    content: (
      <ul style={{ margin: 0, padding: '5px 30px' }}>
        <li>
          Billing Commencement: Monthly Charges begin from the 15 th day of
          purchase of Subscription and are paid quarterly in advance. The
          billing is done on pre-paid basis through online payment in the
          account directly. You can view the account usage and credits
          availability in the product.{' '}
        </li>
        <li>
          All monthly payments, per conversation payments, WhatsApp messaging
          charges etc. are prepaid as Credits in the Online Account and are
          debited based on actual usage. In case of the total usage exceeding
          the limits, you shall need to top-up the credits in the online account
          for continued usage.{' '}
        </li>
        <li>
          For all monthly payments and top up credits etc. the invoice shall be
          raised on the first Monday of the month . You can view your actual
          usage and account statement anytime in the online account{' '}
        </li>
        <li>
          All One Time Set up, Customization and Integration costs must be paid
          in advance before the commencement of work. You can avail of a 15%
          discount on the total amount in lieu of an advance payment of 12 month
          of monthly charges
        </li>
      </ul>
    ),
  },
  {
    heading: '5. Service Availability & Responsibility',
    content: (
      <ul style={{ margin: 0, padding: '5px 30px' }}>
        <li>
          While we strive for consistent uptime, 100% availability is not being
          herewith guaranteed. Planned interruptions for product updates will be
          communicated in advance.{' '}
        </li>
        <li>
          ZoTok does not undertake upon the accuracy of the information
          disseminated by the GenAI Bot and shall not take any responsibility of
          consequent business impact due to inaccurate information or responses.
        </li>
      </ul>
    ),
  },
  {
    heading: '6. Data & Marketing Access',
    content: (
      <ul style={{ margin: 0, padding: '5px 30px' }}>
        <li>
          The data generated by your customers and your teams - including but
          not limited to product information, pricing, orders, payments etc.-
          are exclusively owned by you and ZoTok shall not claim any rights on
          any of the transactional data.{' '}
        </li>
        <li>
          ZoTok shall never provide access to this data to any third party.
          ZoTok may access this transactional data from time to time to provide
          continued services, program enhancement and additional services.{' '}
        </li>
        <li>
          ZoTok Bot and Data Engine shall use the aggregated data, deidentified
          from the actual transaction to improve the platform and provide
          additional ML/ analytics services.{' '}
        </li>
        <li>
          ZoTok shall never share your customer information or their data to any
          third party. However, ZoTok shall be free to use your logo and
          testimonials for offering ZoTok services to your customers.
        </li>
      </ul>
    ),
  },
  {
    heading: '7. Usage Limit Revision',
    content: (
      <ul style={{ margin: 0, padding: '5px 30px' }}>
        <li>
          Your current product may be subject to future limits such as
          additional feature access, customizations, data storage, API calls &
          integrations. Exceeding usage limits may result in additional charges
          or service restrictions.
        </li>
      </ul>
    ),
  },
  {
    heading: '8. Termination of Service',
    content: (
      <ul style={{ margin: 0, padding: '5px 30px' }}>
        <li>
          We reserve the right to suspend or terminate the product access if the
          terms of use are violated, the quarterly advance payment is due past
          30 days or the available prepaid credits are zero. You may also
          terminate services with a 30-day written notice.
        </li>
      </ul>
    ),
  },
];

const UserAgreement: React.FunctionComponent<IUserAgreementProps> = (props) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isAgreed, setIsAgreed] = useState(false);
  const workspace = useAppSelector(getWorkspace);
  useEffect(() => {
    if (workspace?.spaceName) {
      setName(workspace.spaceName);
    }
  }, [workspace]);

  const isDisabled = !name || !email || !isAgreed;
  return (
    <div
      className="purchase-plan-modal-content"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        padding: '32px',
      }}
    >
      <div className="purchase-plan-modal-content-header">
        <img
          src={SHARED_SVGS.LeftArrowBlack}
          onClick={() => props.setCurrentScreen('planSelection')}
          alt=""
          width={24}
        />
        <div className="primary-font-semibold purchase-plan-modal-content-header-heading">
          ZöTok's Terms & Conditions{' '}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          //   flex: '1 0 0',
          alignSelf: 'stretch',
          overflowY: 'auto',
          paddingBottom: '200px', // Add padding to ensure content isn't hidden behind fixed footer
        }}
      >
        {TERMS_AND_CONDITIONS.map((section, index) => (
          <React.Fragment key={index}>
            <div className="user-agreement-heading">{section.heading}</div>
            <div className="user-agreement-content">{section.content}</div>
          </React.Fragment>
        ))}
      </div>

      {/* Trial section footer */}
      <div
        className="trial-section"
        style={{
          position: 'absolute',
          bottom: '4px',
          left: '4px',
          right: '4px',
          zIndex: 10,
          padding: '6px 24px 12px 24px',
          borderRadius: '12px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            className="row1"
            style={{ display: 'flex', alignItems: 'center' }}
          >
            <Checkbox
              checked={isAgreed}
              onChange={() => setIsAgreed(!isAgreed)}
              color="default"
              sx={{
                color: '#FFF',
                paddingLeft: 0,
              }}
            />{' '}
            <div
              style={{
                color: '#FFF',
                fontSize: '16px',
                fontWeight: '400',
                lineHeight: '22px',
                fontFamily: 'Segoe-UI-VF',
                fontVariantNumeric: 'lining-nums proportional-nums',
                fontStyle: 'normal',
              }}
            >
              I have read and agree to ZöTok’s Terms & Conditions.
            </div>
          </div>
          <div className="row2 trial-content" style={{ marginBottom: 8 }}>
            <span style={{ display: 'flex', flexDirection: 'row', gap: 16 }}>
              <ZoInputText
                startAdornment={
                  <img src={SHARED_SVGS.UserBlackIcon} alt="User" />
                }
                name="name"
                onBlur={() => {}}
                placeholder="Enter Customer Name*"
                value={name}
                inputFieldProps={{
                  onChange: (e) => {
                    setName(e.target.value);
                  },
                }}
                onKeyDown={(e) => {
                  //   if (e.key === 'Enter') {
                  // setName(e.currentTarget.value);
                  //   }
                }}
                containerStyles={{
                  background: '#FFF',
                  width: 300,
                  borderRadius: 6,
                }}
              />
              <ZoInputText
                startAdornment={
                  <img
                    src={SHARED_SVGS.EmailBlack}
                    alt="Email"
                    style={{ color: '#000' }}
                  />
                }
                inputFieldProps={{
                  type: 'email',
                  onChange: (e) => {
                    setEmail(e.target.value);
                  },
                }}
                name="name"
                value={email}
                onKeyDown={(e) => {
                  //   if (e.key === 'Enter') {
                  // setEmail(e.currentTarget.value);
                  //   }
                }}
                onBlur={() => {}}
                placeholder="Enter Email ID*"
                containerStyles={{
                  background: '#FFF',
                  width: 300,
                  borderRadius: 6,
                }}
              />
            </span>
            <ZoButton
              style={{
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                width: 200,
                color: '#fff',
                fontWeight: 600,
                minWidth: '132px',
                padding: 0,
              }}
              className="sign-agreement-btn"
              disabled={isDisabled}
              onClick={() => {
                props.handleSignAgreement({ name, email });
              }}
              label={'Sign Agreement'}
            />
          </div>
          <div
            style={{
              color: '#BFBFBF',
              fontVariantNumeric: 'lining-nums proportional-nums',
              fontFamily: 'Segoe-UI-VF',
              fontSize: '14px',
              fontStyle: 'normal',
              fontWeight: '400',
              lineHeight: '20px',
            }}
            className="row3"
          >
            Email ID will be used to send your payment invoices.
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAgreement;
