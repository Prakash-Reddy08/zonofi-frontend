import React from 'react';
import './about.scss';
import { IconSelector } from './components/icon-selector';
import { Form } from './components/form';
export const About = () => {
  const handleIconChange = (icon: string) => {
    console.log(icon);
  };
  return (
    <div className="tab-about">
      <div className="tab-about-header primary-font-semibold">
        Channel Details
      </div>
      <div className="details-container">
        <IconSelector onChange={handleIconChange} />
        <Form />
      </div>
    </div>
  );
};
