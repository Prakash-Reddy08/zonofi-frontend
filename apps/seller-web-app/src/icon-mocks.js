import React from 'react';

const IconComponent = (props) => {
  return React.createElement('div', {
    ...props,
    style: { 
      width: props.width || '16px', 
      height: props.height || '16px',
      display: 'inline-block'
    }
  });
};

export const CheckCircleIcon = IconComponent;
export const CircleIcon = IconComponent;
export const CustomersEmptyIcon = IconComponent;
export const PaymentFailed = IconComponent;
// Add other icons as needed

export default {
  CheckCircleIcon,
  CircleIcon,
  CustomersEmptyIcon,
  PaymentFailed
}; 