import { useState } from 'react';
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import {
  Input,
  MenuItem,
  OutlinedInput,
  Select,
  Switch,
  TextareaAutosize,
  styled,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { ThemeContext, colors } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../../assets';

const instructionsOptions = [
  {
    value: 0,
    label: 'Logistic charges may apply',
  },
  {
    value: 1,
    label: 'The Payment has to be made after 3 days of the delivery',
  },
  {
    value: 2,
    label: 'Cash On Delivery',
  },
  {
    value: 3,
    label: 'Labour charges to paid by the customer',
  },
  {
    value: 4,
    label:
      'Products are frazzle, seasonal products, store in clod storage immediately after delivery, Priceable',
  },
  {
    value: 5,
    label: 'Custom Instruction',
  },
];

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: 'flex',
  '&:active': {
    '& .MuiSwitch-thumb': {
      width: 15,
    },
    '& .MuiSwitch-switchBase.Mui-checked': {
      transform: 'translateX(9px)',
    },
  },
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(12px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#1890ff',
        ...theme.applyStyles('dark', {
          backgroundColor: '#177ddc',
        }),
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(['width'], {
      duration: 200,
    }),
  },
  '& .MuiSwitch-track': {
    borderRadius: 16 / 2,
    opacity: 1,
    backgroundColor: 'rgba(0,0,0,.25)',
    boxSizing: 'border-box',
    ...theme.applyStyles('dark', {
      backgroundColor: 'rgba(255,255,255,.35)',
    }),
  },
}));

interface AdditionalSettingsModalProps {
  isAdditionalSettingsModalOpen: boolean;
  setIsAdditionalSettingsModalOpen: (val: boolean) => void;
}

export const AdditionalSettingsModal: React.FC<
  AdditionalSettingsModalProps
> = ({ isAdditionalSettingsModalOpen, setIsAdditionalSettingsModalOpen }) => {
  const { theme } = React.useContext(ThemeContext);
  const renderHeader = () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 24,
        }}
      >
        <div
          className="comms-font-size-heading"
          style={{ color: '#1D1D22', ...theme.fontConfig.semiBold }}
        >
          Additional Settings
        </div>
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={() => setIsAdditionalSettingsModalOpen(false)}
          style={{ cursor: 'pointer' }}
        />
      </div>
    );
  };

  const renderInputs = () => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        }}
      >
        <div
          style={{
            color: '#676769',
            marginBottom: 4,
            ...theme.fontConfig.regular,
          }}
          className="comms-font-size-regular"
        >
          Instructions to the Buyer
        </div>
        <div style={{ width: '100%', marginBottom: 8 }}>
          {' '}
          <Select
            labelId="demo-simple-select-helper-label"
            id="demo-simple-select-helper"
            defaultValue={1}
            label=""
            onChange={() => {}}
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
              width: '100%',
            }}
            inputProps={{ style: { borderColor: '#626f86' } }}
          >
            {instructionsOptions.map((item) => (
              <MenuItem
                value={item.value}
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: 14,
                  color: '#414854',
                }}
                sx={{ whiteSpace: 'normal', wordWrap: 'break-word' }}
              >
                {item.label}
              </MenuItem>
            ))}
          </Select>{' '}
        </div>
        <div style={{ display: 'flex', width: '100%', marginBottom: 32 }}>
          <TextareaAutosize
            minRows={2}
            defaultValue={
              'Products are frazzle, seasonal products, store in clod storage immediately after delivery, Priceable'
            }
            style={{
              width: '100%',
              padding: '12px 17px 9px 12px',
              background: 'white',
              borderColor: '#29346280',
              borderRadius: 6,
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
            }}
          />
        </div>
        <div
          style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}
        >
          {' '}
          <AntSwitch
            defaultChecked
            inputProps={{ 'aria-label': 'ant design' }}
          />
          <div
            style={{
              marginLeft: 16,
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#091E42',
            }}
          >
            Select this if you want to set an expiry date for the exlusive
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          <div>
            <Select
              value={10}
              label=""
              onChange={() => {}}
              style={{ width: '100%' }}
              sx={{ borderRadius: '6px 0px 0px 6px' }}
              inputProps={{
                style: {
                  borderColor: '#626f86',
                },
              }}
            >
              <MenuItem
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '14px',
                  color: '#091E42',
                }}
                value={10}
              >
                Date
              </MenuItem>
              <MenuItem
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '14px',
                  color: '#091E42',
                }}
                value={20}
              >
                Days
              </MenuItem>
              ={' '}
            </Select>
          </div>
          <div>
            {/* <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                // value={
                //   formDetails[drawerInput?.name]
                //     ? dayjs(formDetails[drawerInput?.name], 'DD/MM/YYYY')
                //     : null
                // }
                format="DD/MM/YYYY"
                
                sx={{
                  marginLeft: "0px",
                  marginRight: "5px",
                  fontSize: "13px",
                  flex: 1,
                  fontFamily: "Seogue-UI",
                  "& .MuiFormLabel-root": {
                    fontSize: 13,
                  },
                  "& .MuiOutlinedInput-root": {
                    fontSize: 13,
                    height: 56,
                    borderLeftWidth: 0,
                    borderRadius: "0px 6px 6px 0px", // Set your desired border radius here
                  },
                }}
                slotProps={{
                  textField: {
                    required: false,
                  },
                }}
              />
            </LocalizationProvider> */}
            <OutlinedInput
              sx={{
                borderColor: '#626F86',
                height: 56,
                borderRadius: '0px 6px 6px 0px',
                // borderTop: "solid 1px #626F86",
                // borderRight: "solid 1px #626F86",
              }}
            />
          </div>
        </div>
      </div>
    );
  };

  const renderFooter = () => {
    return (
      <div
        style={{
          display: 'flex',
          height: '100%',
          alignItems: 'flex-end',
          justifyContent: 'flex-end',
        }}
      >
        <button className="footer-button" onClick={() => {}}>
          Send Price List
        </button>
      </div>
    );
  };
  return (
    <Modal
      open={isAdditionalSettingsModalOpen}
      onClose={() => setIsAdditionalSettingsModalOpen(false)}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          display: 'flex',
          background: 'white',
          flexDirection: 'column',
          width: '50%',
          height: '50%',
          borderRadius: 8,
          padding: 24,
        }}
      >
        {renderHeader()}
        {renderInputs()}
        {renderFooter()}
      </div>
    </Modal>
  );
};
