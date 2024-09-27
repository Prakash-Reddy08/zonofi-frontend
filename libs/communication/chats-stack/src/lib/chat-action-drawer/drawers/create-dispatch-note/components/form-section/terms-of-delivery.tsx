import React, { useEffect } from 'react';
import getString from '../getString';
import { SwitchComponent } from '@zonofi/ui-components';
import { InputTextArea } from '@zonofi/ui-components';
import { DispatchNoteState } from '../../create-dispatch-note';

interface TermsOfDeliveryProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
}
const TermsOfDelivery = (props: TermsOfDeliveryProps) => {
  const { dispatchNoteData, onChange } = props;
  const [showTermsOfDelivery, setTermsOfDelivery] = React.useState(false);
  useEffect(() => {
    if (dispatchNoteData.deliveryTerms) {
      setTermsOfDelivery(true);
    } else {
      setTermsOfDelivery(false);
    }
  }, [dispatchNoteData]);

  const resetData = () => {
    onChange('deliveryTerms', '');
  };

  return (
    <div className="dispatch-note-from">
      <div className="dispatch-note-switch-title">
        <SwitchComponent
          checked={showTermsOfDelivery}
          onClick={() => {
            setTermsOfDelivery(!showTermsOfDelivery);
            showTermsOfDelivery && resetData();
          }}
        />
        {getString({
          text: 'Terms of delivery',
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
          <InputTextArea
            value={dispatchNoteData.deliveryTerms}
            onChange={(e) => {
              onChange('deliveryTerms', e.target.value);
            }}
            placeholder="Enter here..."
          />{' '}
        </>
      )}
    </div>
  );
};

export default TermsOfDelivery;
