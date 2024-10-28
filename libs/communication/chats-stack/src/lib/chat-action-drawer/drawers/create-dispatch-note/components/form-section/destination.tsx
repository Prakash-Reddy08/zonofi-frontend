import React, { useContext, useEffect, useState } from 'react';
import getString from '../getString';
import { SwitchComponent } from '@zonofi/ui-components';
import {
  InputText,
  pincodeValidateWhileTyping,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { InputTextArea } from '@zonofi/ui-components';
import { DispatchNoteState } from '../../create-dispatch-note';

interface DestinationProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
}
const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginLeft: marginLeft || '8px', color: '#091E42' }}
    />
  );
};
const Destination = (props: DestinationProps) => {
  const { dispatchNoteData, onChange } = props;
  const [isFocused, setIsFocused] = useState(false);
  const { theme } = useContext(ThemeContext);
  const [showDestination, setDestination] = React.useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeData, setPincodeData] = useState({
    msg: '',
    status: false,
  });
  // const isDestinationDisplay =
  //   dispatchNoteData?.pincode !== ''
  //   useEffect(() => {
  //     setDestination(isDestinationDisplay);
  //   }, [dispatchNoteData]);

  const styleInputContainer: React.CSSProperties = {
    ...theme.fontConfig.regular,
    fontSize: '14px',
    color: '#091E42',
    padding: '6px 8px',
  };

  useEffect(() => {
    const { success, error } = pincodeValidateWhileTyping(pincode);
    setPincodeData({ status: success, msg: error || '' });
    if (success) {
      onChange('pincode', pincode);
    }
  }, [pincode]);

  useEffect(() => {
    const { city, pincode, fullAddress, customerMaster } = dispatchNoteData;
    if (city || pincode || fullAddress || customerMaster) {
      setDestination(true);
    } else {
      setDestination(false);
    }
  }, [dispatchNoteData]);

  const resetData = () => {
    onChange('city', '');
    onChange('pincode', '');
    onChange('fullAddress', '');
    onChange('customerMaster', false);
  };
  return (
    <div className="dispatch-note-from">
      <div className="dispatch-note-switch-title">
        <SwitchComponent
          checked={showDestination}
          onClick={() => {
            setDestination(!showDestination);
            showDestination && resetData();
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
      {showDestination && (
        <>
          {getString({
            text: 'Enter the delivery destination of the customer',
            fontSize: '12px',
          })}
          <InputText
            name={'City'}
            placeholder="City Name"
            value={dispatchNoteData.city}
            onBlur={() => { }}
            startAdornment={getImageIcon(SHARED_SVGS.CityIcon)}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {
                onChange('city', e.target.value);
              },
            }}
            textFeildStyleProps={{
              minHeight: '32px',
            }}
          />
          <InputText
            name={'pincode'}
            placeholder="Pincode"
            value={dispatchNoteData.pincode}
            onBlur={() => { }}
            startAdornment={getImageIcon(SHARED_SVGS.Pincode)}
            error={pincode !== '' && !pincodeData.status}
            helperText={
              pincode !== '' && !pincodeData.status ? pincodeData.msg : ''
            }
            inputFieldProps={{
              style: styleInputContainer,
              // value: dispatchNoteData.pincode,
              onChange: (e) => {
                setPincode(e.target.value);
              },
            }}
            textFeildStyleProps={{
              minHeight: '32px',
              marginTop: '8px',
            }}
          />
          <div
            style={{
              display: 'flex',
              gap: '4px',
              border: isFocused ? '1px solid rgb(51, 167, 232)' : '1px solid #626F86',
              borderRadius: '4px',
              padding: '6px 8px',
              marginTop: '8px',
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            tabIndex={0} // Make div focusable to track focus/blur events
          >
            {getImageIcon(SHARED_SVGS.LocationDark, '0px')}
            <InputTextArea
              placeholder="Please Provide Address"
              maxRows={1}
              value={dispatchNoteData.fullAddress}
              onChange={(e) => {
                onChange('fullAddress', e.target.value);
              }}
              inputTextAreaStyle={{
                marginTop: '8px',
                border: 'none',
                padding: '0px',
                margin: '0px',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              gap: '8px',
              alignItems: 'center',
              marginTop: '8px',
            }}
            onClick={() =>
              onChange('customerMaster', !dispatchNoteData.customerMaster)
            }
          >
            {getImageIcon(
              dispatchNoteData.customerMaster
                ? SHARED_SVGS.CheckBoxZonoBlue
                : SHARED_SVGS.UncheckedBox,
              '0px',
              '14px'
            )}
            {getString({
              text: 'Update the customer master',
              fontSize: '12px',
              marginTop: '0px',
              marginBottom: '0px',
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default Destination;
