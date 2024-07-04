import React from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import './customer-add-drawer.scss';

interface CustomerDrawerCfaAccordionSectionProps {}

export const CustomerDrawerCfaAccordionSection: React.FC<
  CustomerDrawerCfaAccordionSectionProps
> = ({}) => {
  return (
    <div className="customer-drawer-cfa-section">
      <div className="customer-drawer-cfa-section-search">
        <img src={SVGS.Search} />
        <input type="text" placeholder="Search to add CFA" />
      </div>
      <div></div>
    </div>
  );
};
