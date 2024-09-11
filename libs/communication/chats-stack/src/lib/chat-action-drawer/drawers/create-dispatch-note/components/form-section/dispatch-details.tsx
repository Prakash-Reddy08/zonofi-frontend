import { FormControlLabel, Radio, RadioGroup } from '@mui/material';
import { InputText, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import getString from '../getString';

const RadioButton = (
  <Radio
    style={{ padding: '0px', marginRight: '4px' }}
    sx={{
      color: '#707070',
      '&.Mui-checked': {
        color: '#32A7E8',
      },
      '& .MuiSvgIcon-root': {
        fontSize: 16,
      },
    }}
  />
);

const getImageIcon = (src: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={'20px'}
      height={'20px'}
      style={{ marginLeft: '8px' }}
    />
  );
};

const DispatchDetails = () => {
  const { theme } = useContext(ThemeContext);
  const containerStyle: React.CSSProperties = {
    width: '76px',
    margin: '0px',
    padding: '8px',
    border: '1px solid #DCDFE4',
    borderRadius: '4px',
  };

  return (
    <div className="dispatch-note-from">
      {getString({
        text: 'Dispatch Note Form',
        fontSize: '14px',
        fontStyle: 'semibold',
        marginBottom: '0px',
        marginTop: '0px',
      })}
      {getString({
        text: 'Do you have the AWB / LR / Docket Number to enter?',
        fontSize: '12px',
      })}
      <RadioGroup
        row
        aria-labelledby="demo-row-radio-buttons-group-label"
        name="row-radio-buttons-group"
        style={{ display: 'flex', gap: '12px' }}
      >
        <FormControlLabel
          sx={{
            ...containerStyle,
            '& .MuiFormControlLabel-label': {
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
            },
          }}
          value="Yes"
          control={RadioButton}
          label="Yes"
        />
        <FormControlLabel
          sx={{
            ...containerStyle,
            '& .MuiFormControlLabel-label': {
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
            },
          }}
          value="No"
          control={RadioButton}
          label="No"
        />
      </RadioGroup>
      {getString({
        text: 'Enter the AWB / LR / Docket Number*',
        fontSize: '12px',
      })}
      <InputText
        name={'awb'}
        onBlur={() => {}}
        placeholder='AWB / LR / Docket Number'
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
      Date Picker
      {getString({
        text: 'Please enter the number of boxes you are sending or the total weight of the package.*',
        fontSize: '12px',
      })}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <InputText
          name={'box'}
          onBlur={() => {}}
          placeholder='Total Box'
          startAdornment={getImageIcon(SHARED_SVGS.Assets)}
          inputFieldProps={{
            style: {
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
              padding: '6px 2px',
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
          placeholder='Total Weight'
          startAdornment={getImageIcon(SHARED_SVGS.Weight)}
          inputFieldProps={{
            style: {
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
              padding: '6px 2px',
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
