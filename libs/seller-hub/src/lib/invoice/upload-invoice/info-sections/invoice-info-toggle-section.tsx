import React from 'react';
import { Switcher } from '../../../components';
import './invoice-info-toggle-section.scss';

type InvoiceInfoToggleSectionProps = {
  title: string;
  checked: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
};

export const InvoiceInfoToggleSection: React.FC<
  InvoiceInfoToggleSectionProps
> = ({ title, checked, onToggle, children }) => {
  return (
    <div className="invoice-info-card-view">
      <div className="invoice-info-card-view--header">
        <Switcher
          checked={checked}
          onChange={onToggle}
          switcherStyles={{
            switchSize: { width: 34, height: 20 },
            thumbSize: { width: 14, height: 14 },
            checkedTransform: 'translateX(14px)',
            noSelectBg: '#f0f0f0',
            thumbColor: checked ? '#fff' : '#8c8c8c',
          }}
        />

        <div className="invoice-info-card-view--title font-semibold">
          {title}
        </div>
      </div>
      {checked && children && (
        <div className="invoice-info-card-view--content">{children}</div>
      )}
    </div>
  );
};
