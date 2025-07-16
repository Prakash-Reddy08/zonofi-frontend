import React, { useEffect, useState } from 'react';
import getString from '../getString';
import {
  Switcher,
  ZoHubInputText,
  ZoHubInputTextArea,
} from '../../../../components';
import { SVGS } from '../../../../assets';
import { DispatchNoteState } from '@zonofi/zono-money-store';
import { pincodeValidate } from '@zonofi/common/functions/validation-rules';
import { switcherStyles } from '../../../../constants';
import { View } from '../../../../common';
import { getImageIcon } from '../getImageIcon';

interface DestinationProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
}

const Destination = (props: DestinationProps) => {
  const { dispatchNoteData, onChange } = props;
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
    fontFamily: 'Segoe-UI-VF',
    fontSize: '14px',
    color: '#091E42',
    padding: '6px 8px',
  };

  useEffect(() => {
    const { success, error } = pincodeValidate(pincode);
    setPincodeData({ status: success, msg: error || '' });
    if (success) {
      onChange('pincode', pincode);
    }
  }, [pincode]);

  useEffect(() => {
    const { city, pincode, fullAddress, customerMaster } = dispatchNoteData;
    if (city || pincode || fullAddress || customerMaster) {
      setDestination(true);
    }
    // else {
    //   setDestination(false);
    // }
  }, [dispatchNoteData]);

  const resetData = () => {
    onChange('city', '');
    onChange('pincode', '');
    onChange('fullAddress', '');
    onChange('customerMaster', false);
  };
  return (
    <View className="invoice-form-container-input-dispatch-note-form-container-main">
      <View className="invoice-form-container-input-dispatch-note-form-container-main-switch">
        <Switcher
          checked={showDestination}
          onClick={() => {
            setDestination(!showDestination);
            showDestination && resetData();
          }}
          switcherStyles={switcherStyles}
        />
        {getString({
          text: 'Destination',
          fontSize: '14px',
          fontStyle: 'semibold',
          marginTop: '0px',
          marginBottom: '0px',
        })}
      </View>
      {showDestination && (
        <View className="invoice-form-container-input-dispatch-note-form-container-main-input">
          {getString({
            text: 'Enter the delivery destination of the customer',
            fontSize: '12px',
          })}
          <ZoHubInputText
            name={'City'}
            placeholder="City Name"
            value={dispatchNoteData.city}
            onBlur={() => {}}
            startAdornment={getImageIcon(SVGS.CityIcon, '0px')}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {
                onChange('city', e.target.value);
              },
            }}
            containerStyles={{
              width: '100%',
            }}
            customZoInputContainerStyle={{
              width: '100%',
            }}
            textFeildStyleProps={{
              minHeight: '32px',
            }}
          />
          <ZoHubInputText
            name={'pincode'}
            placeholder="Pincode"
            value={dispatchNoteData.pincode}
            onBlur={() => {}}
            startAdornment={getImageIcon(SVGS.Pincode, '0px')}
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
            containerStyles={{
              width: '100%',
            }}
            customZoInputContainerStyle={{
              width: '100%',
            }}
            textFeildStyleProps={{
              minHeight: '32px',
            }}
          />
          <View className="invoice-form-container-input-dispatch-note-form-container-main-input-container">
            {getImageIcon(SVGS.Location, '0px')}
            <ZoHubInputTextArea
              placeholder="Please Provide Address"
              maxRows={1}
              value={dispatchNoteData.fullAddress}
              onChange={(e) => {
                onChange('fullAddress', e.target.value);
              }}
              inputTextAreaStyle={{
                border: 'none',
                margin: '0px',
                height: '32px',
                padding: 0,
              }}
            />
          </View>
          <View
            className="invoice-form-container-input-dispatch-note-form-container-main-input-container no-border"
            onPress={() =>
              onChange('customerMaster', !dispatchNoteData.customerMaster)
            }
          >
            {getImageIcon(
              dispatchNoteData.customerMaster
                ? SVGS.CheckBoxZonoBlue
                : SVGS.UncheckedBox,
              '0px',
              '14px'
            )}
            {getString({
              text: 'Update the customer master',
              fontSize: '12px',
              marginTop: '0px',
              marginBottom: '0px',
            })}
          </View>
        </View>
      )}
    </View>
  );
};

export default Destination;
