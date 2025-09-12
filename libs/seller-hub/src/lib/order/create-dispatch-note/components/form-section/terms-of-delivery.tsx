import React, { useEffect } from 'react';
import getString from '../getString';
import { Switcher, ZoHubInputTextArea } from '../../../../components';
import { DispatchNoteState } from '@zonofi/zono-money-store';
import { switcherStyles } from '../../../../constants';
import { View } from '../../../../common';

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
    }
    // else {
    //   setTermsOfDelivery(false);
    // }
  }, [dispatchNoteData]);

  const resetData = () => {
    onChange('deliveryTerms', '');
  };

  return (
    <View className="invoice-form-container-input-dispatch-note-form-container-main">
      <div className="invoice-form-container-input-dispatch-note-form-container-main-switch">
        <Switcher
          checked={showTermsOfDelivery}
          switcherStyles={switcherStyles}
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
        <View className="invoice-form-container-input-dispatch-note-form-container-main-input">
          {' '}
          {getString({
            text: 'Enter terms of delivery for the customer',
            fontSize: '12px',
          })}
          <ZoHubInputTextArea
            value={dispatchNoteData.deliveryTerms}
            onChange={(e) => {
              onChange('deliveryTerms', e.target.value);
            }}
            containerStyles={{
              width: '100%',
            }}
            placeholder="Enter here..."
          />{' '}
        </View>
      )}
    </View>
  );
};

export default TermsOfDelivery;
