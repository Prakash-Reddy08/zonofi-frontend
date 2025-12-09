import React, { useState } from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import {
  getTemplateCategory,
  HeaderComponent,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const RowRadioButtonsGroup: React.FC<{
  onFormatChange: (value: string) => void;
  selectedHeaderFormat: HeaderComponent['format'] | 'None';
  isCarousel: boolean;
}> = ({ onFormatChange, selectedHeaderFormat, isCarousel }) => {
  const [selectedValue, setSelectedValue] = useState('none');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSelectedValue(value);
    onFormatChange?.(value);
  };

  const customStyles = {
    '&.MuiFormControlLabel-root .MuiFormControlLabel-label': {
      margin: 0,
      display: 'flex',
      gap: '4px',
    },
    '&.MuiTypography-root': {
      font: 'Seogoe-UI-VF',
      margin: 0,
      fontFamily: 'Segoe-UI-VF',
      fontSize: '14px',
      fontWeight: 500,
      lineHeight: '20px',
    },
  };

  return (
    <FormControl
      sx={{
        '&.MuiFormControl-root': {
          width: '100%',
          justifyContent: 'space-between',
          font: 'Seogoe-UI-VF',
          fontSize: '14px',
          fontWeight: 500,
          lineHeight: '20px',
        },
      }}
    >
      <RadioGroup
        row
        aria-labelledby="demo-row-radio-buttons-group-label"
        className="primary-font-semibold"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          font: 'Seogoe-UI-VF',
          color: '#000000',
          '& .MuiRadio': {
            color: '#8c8c8c',
          },
          '& .MuiRadio-selected': {
            color: '#32A7E8',
          },
        }}
        onChange={handleChange}
        defaultValue={'None'}
        defaultChecked={true}
        value={selectedHeaderFormat}
      >
        <FormControlLabel
          value="None"
          control={<Radio />}
          label="None"
          defaultChecked={true}
          disabled={isCarousel}
          sx={{ ...customStyles }}
        />
        <FormControlLabel
          value="TEXT"
          control={<Radio />}
          label="Text"
          disabled={isCarousel}
          sx={{ ...customStyles }}
        />
        <FormControlLabel
          value="IMAGE"
          control={<Radio />}
          label="Image"
          sx={{ ...customStyles }}
        />
        <FormControlLabel
          value="VIDEO"
          control={<Radio />}
          label="Video"
          disabled={isCarousel}
          sx={{ ...customStyles }}
        />
        <FormControlLabel
          value="DOCUMENT"
          control={<Radio />}
          label="Document"
          disabled={isCarousel}
          sx={{ ...customStyles }}
        />
        <FormControlLabel
          value="LOCATION"
          control={<Radio />}
          label="Location"
          disabled={isCarousel}
          sx={{ ...customStyles }}
        />
      </RadioGroup>
    </FormControl>
  );
};
