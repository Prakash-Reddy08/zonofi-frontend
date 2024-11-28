import React, { useContext, useState } from 'react';
import getString from '../getString';
import { ZoDatePicker } from '@zonofi/zo-components';
import { InputText, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { DispatchNoteState } from '../../create-dispatch-note';
import dayjs from 'dayjs';
import FileUpload from '../file-upload';
import { Skeleton } from '@mui/material';
import { onlyDigits } from '@zonofi/common';

interface DispatchDetailsProps {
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
      style={{ marginLeft: marginLeft || '8px' }}
    />
  );
};

const DispatchDetails: React.FC<DispatchDetailsProps> = (props) => {
  const { dispatchNoteData, onChange } = props;
  const { theme } = useContext(ThemeContext);
  const [isFocused, setIsFocused] = useState(false);

  const onDateChange = (val: any) => {
    const date = dayjs(val).format('YYYY-MM-DD');
    onChange('dispatchDate', date);
  };

  return (
    <div className="dispatch-note-from" style={{ marginTop: '16px' }}>
      {getString({
        text: 'Upload dispatch note document',
        fontStyle: 'semibold',
        marginTop: '0px',
      })}
      <FileUpload {...props} />
      {getString({
        text: 'Dispatch details',
        fontStyle: 'semibold',
        marginTop: '16px',
        marginBottom: '0px',
      })}

      {dispatchNoteData.isFileUploading ? (
        <Skeleton animation="wave" height={'44px'} />
      ) : (
        <>
          {getString({
            text: 'AWB / LR / Docket Number*',
            fontSize: '12px',
          })}
          <InputText
            name={'awb'}
            onFocus={() => setIsFocused(true)} // Highlight on focus
            onBlur={() => setIsFocused(false)} // Remove highlight on blur
            value={dispatchNoteData.awbLrDocketNumber}
            placeholder="AWB / LR / Docket Number"
            inputFieldProps={{
              style: {
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: '#091E42',
                padding: '6px 12px',
                border: `2px solid ${isFocused ? '#3498db' : '#ccc'}`, // Change border color based on focus
                outline: 'none', // Prevent default outline
              },
              onChange: (e) => {
                onChange('awbLrDocketNumber', e.target.value);
              },
            }}
            textFeildStyleProps={{
              height: '32px',
            }}
          />
        </>
      )}

      {dispatchNoteData.isFileUploading ? (
        <Skeleton animation="wave" height={'44px'} />
      ) : (
        <>
          {getString({ text: 'Select the dispatch date*', fontSize: '12px' })}
          <ZoDatePicker
            label={''}
            disablePast
            onChange={(val) => {
              onDateChange(val);
            }}
            value={dispatchNoteData.dispatchDate}
            placeholder="Select date"
            startAdornment={getImageIcon(SHARED_SVGS.CalendarIcon, '0px')}
            inputFieldProps={{ padding: '6px 8px' }}
            dateFeildStyleProps={{ padding: '6px 8px' }}
          />
        </>
      )}

      {dispatchNoteData.isFileUploading ? (
        <Skeleton animation="wave" height={'44px'} />
      ) : (
        <>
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
                value: dispatchNoteData.totalBox,
                onChange: (e) => {
                  if (
                    onlyDigits(e.target.value || dispatchNoteData.totalBox)
                      .success
                  ) {
                    if (dispatchNoteData.totalWeight) {
                      onChange('totalWeight', '');
                    }
                    onChange('totalBox', e.target.value);
                  }
                },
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
                value: dispatchNoteData.totalWeight,
                onChange: (e) => {
                  if (
                    onlyDigits(e.target.value || dispatchNoteData.totalWeight)
                      .success
                  ) {
                    if (dispatchNoteData.totalBox) {
                      onChange('totalBox', '');
                    }
                    onChange('totalWeight', e.target.value);
                  }
                },
              }}
              textFeildStyleProps={{
                height: '32px',
              }}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default DispatchDetails;
