import React, { useContext } from 'react';
import getString from '../getString';
import DatePickers from 'libs/ui-components/src/Inputs/DatePicker';
import { InputText, SHARED_SVGS, ThemeContext } from '@zonofi/shared';

const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginLeft: marginLeft || '8px' }}
    />
  );
};

const DispatchDetails = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="dispatch-note-from" style={{ marginTop: '8px' }}>
      {getString({
        text: 'Dispatch Note Form',
        fontSize: '14px',
        fontStyle: 'semibold',
        marginBottom: '0px',
        marginTop: '0px',
      })}
      {getString({
        text: 'Upload your dispatch here. Accepted file formats PNG, JPEG & PDF. Maximum file size: 5MB.',
        fontSize: '12px',
      })}

      <div className="dispatch-note-upload">
        {getImageIcon(SHARED_SVGS.UploadIconBlue, '0', '14px')}
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '14px',
            color: '#32A7E8',
          }}
        >
          Upload file
        </span>
      </div>

      {getString({ text: 'Dispatch details', fontStyle: 'semibold' })}

      {getString({
        text: 'AWB / LR / Docket Number*',
        fontSize: '12px',
      })}
      <InputText
        name={'awb'}
        onBlur={() => {}}
        placeholder="AWB / LR / Docket Number"
        inputFieldProps={{
          style: {
            ...theme.fontConfig.regular,
            fontSize: '14px',
            color: '#091E42',
            padding: '6px 12px',
          },
          onChange: (e) => {},
        }}
        textFeildStyleProps={{
          height: '32px',
        }}
      />
      {getString({ text: 'Select the dispatch date*', fontSize: '12px' })}
      <DatePickers
        label={''}
        onChange={(e) => {}}
        value={''}
        placeholder="Select date"
        startAdornment={getImageIcon(SHARED_SVGS.CalendarIcon, '0px')}
        inputFieldProps={{ padding: '6px 8px' }}
        dateFeildStyleProps={{ padding: '6px 8px' }}
      />
      {getString({
        text: 'Please enter the number of boxes you are sending or the total weight of the package.*',
        fontSize: '12px',
      })}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <InputText
          name={'box'}
          onBlur={() => {}}
          placeholder="Total Box"
          startAdornment={getImageIcon(SHARED_SVGS.Assets)}
          inputFieldProps={{
            style: {
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
              padding: '6px 8px',
            },
            onChange: (e) => {},
          }}
          textFeildStyleProps={{
            height: '32px',
          }}
        />
        <span
          style={{
            ...theme.fontConfig.bold,
            fontSize: '8px',
            color: '#AAAAAA',
          }}
        >
          OR
        </span>
        <InputText
          name={'weight'}
          onBlur={() => {}}
          placeholder="Total Weight"
          startAdornment={getImageIcon(SHARED_SVGS.Weight)}
          inputFieldProps={{
            style: {
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
              padding: '6px 8px',
            },
            onChange: (e) => {},
          }}
          textFeildStyleProps={{
            height: '32px',
          }}
        />
      </div>
    </div>
  );
};

export default DispatchDetails;
