import React from 'react';
import './add-principal-form-section.scss';
import { styled } from '@mui/material/styles';
import { Switch } from '@mui/material';

const IOSSwitch = styled(Switch)(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  display: 'flex',
  '&:active': {
    '& .MuiSwitch-thumb': {
      width: 22,
    },
    '& .MuiSwitch-switchBase.Mui-checked': {
      transform: 'translateX(20px)',
    },
  },
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#2ABB7F', // Checked color
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
    width: 22,
    height: 22,
    borderRadius: 11,
    transition: theme.transitions.create(['width'], {
      duration: 200,
    }),
  },
  '& .MuiSwitch-track': {
    borderRadius: 13,
    opacity: 1,
    backgroundColor: theme.palette.mode === 'dark' ? '#39393D' : '#E9E9EA',
    boxSizing: 'border-box',
  },
}));
interface AddPrincipalFormSectionProps {
  heading: string;
  subHeading: string;
  children: React.ReactNode;
  showSwitchButton?: boolean;
  onToggleSwitchButton?: (value: boolean) => void;
  switchButtonCurrentState?: boolean;
}
export const AddPrincipalFormSection: React.FC<
  AddPrincipalFormSectionProps
> = ({
  heading,
  subHeading,
  children,
  showSwitchButton,
  onToggleSwitchButton,
  switchButtonCurrentState,
}) => {
  return (
    <div className="add-principal-form-section-wrapper">
      <div className="add-principal-form-section-wrapper-top">
        <div className="add-principal-form-selection-wrapper-top-left">
          <div className="add-principal-form-section-wrapper-top-left-heading primary-font-semibold">
            {heading}
          </div>
          <div className="add-principal-form-section-wrapper-top-left-subheading primary-font-regular">
            {subHeading}
          </div>
        </div>
        <div className="add-principal-form-selection-wrapper-top-right">
          {showSwitchButton ? (
            <IOSSwitch
              checked={switchButtonCurrentState}
              onChange={(e) => onToggleSwitchButton?.(e.target.checked)}
            />
          ) : null}
        </div>
      </div>
      {children}
    </div>
  );
};
