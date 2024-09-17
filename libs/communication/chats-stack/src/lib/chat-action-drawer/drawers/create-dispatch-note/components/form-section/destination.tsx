import React, { useContext } from 'react';
import getString from '../getString';
import { SwitchComponent } from '@zonofi/ui-components';
import {
  InputText,
  pincodeValidateWhileTyping,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { InputTextArea } from '@zonofi/ui-components';
import { DispatchNoteState } from '../../index';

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
  const { theme } = useContext(ThemeContext);
  const [showDestination, setDestination] = React.useState(false);
  const styleInputContainer: React.CSSProperties = {
    ...theme.fontConfig.regular,
    fontSize: '14px',
    color: '#091E42',
    padding: '6px 8px',
  };
  const onChangePincode = (value: string) => {
    const { success } = pincodeValidateWhileTyping(
      value || dispatchNoteData.pincode
    );
    if (success) {
      onChange('pincode', value);
    }
  };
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
          checked={showDestination}
          onClick={() => {
            setDestination(!showDestination);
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
            onBlur={() => {}}
            startAdornment={getImageIcon(SHARED_SVGS.CityIcon)}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {
                onChange('city', e.target.value);
              },
            }}
            textFeildStyleProps={{
              height: '32px',
            }}
          />
          <InputText
            name={'pincode'}
            placeholder="Pincode"
            value={dispatchNoteData.pincode}
            onBlur={() => {}}
            startAdornment={getImageIcon(SHARED_SVGS.Pincode)}
            inputFieldProps={{
              style: styleInputContainer,
              value: dispatchNoteData.pincode,
              onChange: (e) => {
                onChangePincode(e.target.value);
              },
            }}
            textFeildStyleProps={{
              height: '32px',
              marginTop: '8px',
            }}
          />
          <div
            style={{
              display: 'flex',
              gap: '4px',
              border: '1px solid #626F86',
              borderRadius: '4px',
              padding: '6px 8px',
              marginTop: '8px',
            }}
          >
            {getImageIcon(SHARED_SVGS.Location, '0px')}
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
