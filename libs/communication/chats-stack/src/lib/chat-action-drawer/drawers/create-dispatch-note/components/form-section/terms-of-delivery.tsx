import React from 'react';
import getString from '../getString';
import SwitchComponent from 'libs/ui-components/src/switch/switch';
import InputTextArea from 'libs/ui-components/src/Inputs/InputTextArea';

const TermsOfDelivery = () => {
  const [showTermsOfDelivery, setTermsOfDelivery] = React.useState(false);
  return (
    <div className="dispatch-note-from">
      <div
        style={{
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          marginBottom: '4px',
        }}
      >
        <SwitchComponent
          checked={showTermsOfDelivery}
          onClick={() => {
            setTermsOfDelivery(!showTermsOfDelivery);
          }}
        />
        {getString({
          text: 'Destination',
          fontSize: '14px',
          fontStyle: 'semibold',
          marginTop: '0px',
          marginBottom: '0px',
        })}
      </div>
      {showTermsOfDelivery && (
        <>
          {' '}
          {getString({
            text: 'Enter terms of delivery for the customer',
            fontSize: '12px',
          })}
          <InputTextArea onChange={(e) => {}} placeholder="Enter here..." />{' '}
        </>
      )}
    </div>
  );
};

export default TermsOfDelivery;
