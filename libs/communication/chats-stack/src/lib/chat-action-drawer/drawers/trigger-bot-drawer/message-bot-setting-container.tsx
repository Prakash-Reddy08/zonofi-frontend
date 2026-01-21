import React, { ReactNode } from 'react';
import './message-bot-setting-container.scss';
import { Switch } from '@mui/material';
import { styled } from '@mui/material/styles';
import { ZoSelect } from '@zonofi/zo-components';
import { DefaultBotOperatorEnum } from '@zonofi/seller-rtk-store';

interface MessageBotSettingContainerProps {
  children: ReactNode;
  title: string;
  description: string;
  showSwitchButton?: boolean;
  switchButtonCurrentState?: boolean;
  showLogicalConditionDropdown?: boolean;
  handleLogicalOperatorChange?: (val: any) => void;
  onToggleSwitchButton?: (val: boolean) => void;
  currentLogicalCondition?: DefaultBotOperatorEnum;
  badgeText?: string;
}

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
export const MessageBotSettingContainer: React.FC<
  MessageBotSettingContainerProps
> = ({
  children,
  title,
  description,
  onToggleSwitchButton,
  showSwitchButton,
  switchButtonCurrentState,
  handleLogicalOperatorChange,
  showLogicalConditionDropdown,
  currentLogicalCondition,
  badgeText,
}) => {
  return (
    <div className="message-bot-setting-container">
      <div className="message-bot-setting-container-header">
        <div className="message-bot-setting-container-header-left">
          <div className="message-bot-setting-container-header-left-top">
            <span className="primary-font-semibold seller-font-size-medium">
              {title}
            </span>
            {badgeText ? (
              <span className="primary-font-regular seller-font-size-small bot-setting-badge">
                {badgeText}
              </span>
            ) : null}
          </div>
          <span className="primary-font-regular seller-font-size-regular bot-setting-description">
            {description}
          </span>
        </div>
        <div className="message-bot-setting-container-header-right">
          {showLogicalConditionDropdown ? (
            <ZoSelect
              options={Object.values(DefaultBotOperatorEnum)?.map((opt) => ({
                label: opt,
                value: opt,
              }))}
              onSelectValue={(val) => {
                handleLogicalOperatorChange && handleLogicalOperatorChange(val);
              }}
              placeholder=""
              value={currentLogicalCondition}
              renderValue={(selected) => (
                <span className="primary-font-regular seller-font-size-medium">
                  {selected}
                </span>
              )}
              customZoContainerStyle={{
                width: '120px',
              }}
            />
          ) : null}
          {showSwitchButton ? (
            <IOSSwitch
              checked={switchButtonCurrentState}
              onChange={(e) => onToggleSwitchButton?.(e.target.checked)}
            />
          ) : null}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
};
