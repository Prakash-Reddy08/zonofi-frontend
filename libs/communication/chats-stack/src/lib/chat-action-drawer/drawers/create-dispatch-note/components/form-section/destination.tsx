import React, { useContext } from 'react';
import getString from '../getString';
import SwitchComponent from 'libs/ui-components/src/switch/switch';
import { InputText, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import InputTextArea from 'libs/ui-components/src/Inputs/InputTextArea';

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
const Destination = () => {
  const { theme } = useContext(ThemeContext);
  const [showDestination, setDestination] = React.useState(false);
  const styleInputContainer: React.CSSProperties = {
    ...theme.fontConfig.regular,
    fontSize: '14px',
    color: '#091E42',
    padding: '6px 2px',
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
            onBlur={() => {}}
            startAdornment={getImageIcon(SHARED_SVGS.CityIcon)}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {},
            }}
            textFeildStyleProps={{
              height: '32px',
            }}
          />
          <InputText
            name={'pincode'}
            placeholder="Pincode"
            onBlur={() => {}}
            startAdornment={getImageIcon(SHARED_SVGS.Pincode)}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {},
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
              onChange={(e) => {}}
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
          >
            {getImageIcon(SHARED_SVGS.CheckBoxZonoBlue, '0px', '14px')}
            {getString({
              text: 'Update the customer master',
              fontSize: '12',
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
