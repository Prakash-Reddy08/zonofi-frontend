import React, { useContext } from 'react';
import { InputText, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import SwitchComponent from 'libs/ui-components/src/switch/switch';

interface getStringProps {
  text: string;
  fontSize?: string;
  fontStyle?: 'semibold' | 'regular';
  marginTop?: string;
  marginBottom?: string;
}

const getImageIcon = (src: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={'20px'}
      height={'20px'}
      style={{ marginLeft: '8px', color: '#091E42' }}
    />
  );
};

const TransporterVehicleDetails = () => {
  const { theme } = useContext(ThemeContext);
  const [showTransporterVehicleDetails, setTransporterVehicleDetails] =
    React.useState(false);
  const getString: React.FC<getStringProps> = ({
    text,
    fontSize,
    fontStyle,
    marginTop,
    marginBottom,
  }) => {
    const fontConfig =
      fontStyle === 'semibold'
        ? { ...theme.fontConfig.semiBold }
        : { ...theme.fontConfig.regular };
    return (
      <span
        style={{
          ...fontConfig,
          fontSize: fontSize || '14px',
          color: '#1D1D22',
          marginBottom: marginBottom || '4px',
          marginTop: marginTop || '12px',
        }}
      >
        {text}
      </span>
    );
  };

  const styleInputContainer: React.CSSProperties = {
    ...theme.fontConfig.regular,
    fontSize: '14px',
    color: '#091E42',
    padding: '6px 8px',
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
          checked={showTransporterVehicleDetails}
          onClick={() => {
            setTransporterVehicleDetails(!showTransporterVehicleDetails);
          }}
        />
        {getString({
          text: 'TransporterVehicleDetails',
          fontSize: '14px',
          fontStyle: 'semibold',
          marginTop: '0px',
          marginBottom: '0px',
        })}
      </div>
      {showTransporterVehicleDetails && (
        <>
          {getString({
            text: 'Can you provide the Transporter Name?',
            fontSize: '12px',
          })}
          <InputText
            name={'transporterName'}
            placeholder="Transporter Name"
            onBlur={() => {}}
            startAdornment={getImageIcon(SHARED_SVGS.Truck)}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {},
            }}
            textFeildStyleProps={{
              height: '32px',
            }}
          />
          {getString({ text: 'What is the vehicle number?', fontSize: '12px' })}
          <InputText
            name={'vehicleNumber'}
            placeholder="Vehicle number"
            startAdornment={getImageIcon(SHARED_SVGS.Steering)}
            onBlur={() => {}}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {},
            }}
            textFeildStyleProps={{
              height: '32px',
            }}
          />
          {getString({
            text: 'Provide the driver name and phone number if you know',
            fontSize: '12px',
          })}
          <InputText
            name={'driverName'}
            placeholder="Driver name"
            onBlur={() => {}}
            startAdornment={getImageIcon(SHARED_SVGS.DriverIcon)}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {},
            }}
            textFeildStyleProps={{
              height: '32px',
            }}
          />
          <InputText
            name={'driverPhone'}
            placeholder="Driver phone number"
            onBlur={() => {}}
            startAdornment={getImageIcon(SHARED_SVGS.PhoneIcon)}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {},
            }}
            textFeildStyleProps={{
              height: '32px',
              marginTop: '8px',
            }}
          />
        </>
      )}{' '}
    </div>
  );
};

export default TransporterVehicleDetails;
