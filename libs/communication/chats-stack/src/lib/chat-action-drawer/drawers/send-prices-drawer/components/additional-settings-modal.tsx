import { useState } from 'react';
import * as React from 'react';
import './App.css';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import {
  Input,
  MenuItem,
  Select,
  Switch,
  TextareaAutosize,
  styled,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: 'flex',
  '&:active .MuiSwitch-thumb': {
    width: 15,
  },
  '& .MuiSwitch-switchBase.Mui-checked': {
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
    borderRadius: 8,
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

export default const AdditionalSettingsModal: React.FC<
  AdditionalSettingsModalProps
> = ({ isAdditionalSettingsModalOpen, setIsAdditionalSettingsModalOpen }) => {
  const renderHeader = () => (
    <div className="modal-header">
      <div>Additional Settings</div>
      <div>X</div>
    </div>
  );

  const renderInputs = () => (
    <div className="modal-inputs">
      <div className="input-label">Instructions to the Buyer</div>
      <div className="full-width">
        <Select
          labelId="demo-simple-select-helper-label"
          id="demo-simple-select-helper"
          value={10}
          onChange={() => {}}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select>
      </div>
      <div className="full-width">
        <TextareaAutosize minRows={2} className="textarea" />
      </div>
      <div className="switch-container">
        <AntSwitch defaultChecked inputProps={{ 'aria-label': 'ant design' }} />
        <div className="switch-label">
          Select this if you want to set an expiry date for the exclusive
        </div>
      </div>
      <div className="date-picker-container">
        <Select value={10} onChange={() => {}}>
          <MenuItem value={10}>Date</MenuItem>
          <MenuItem value={20}>Days</MenuItem>
        </Select>
        <Input className="date-picker-input" />
      </div>
    </div>
  );

  const renderFooter = () => (
    <div className="modal-footer">
      <Button>Send Price List</Button>
    </div>
  );

  return (
    <Modal
      open={isAdditionalSettingsModalOpen}
      onClose={() => setIsAdditionalSettingsModalOpen(false)}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <div className="modal-content">
        {renderHeader()}
        {renderInputs()}
        {renderFooter()}
      </div>
    </Modal>
  );
};
