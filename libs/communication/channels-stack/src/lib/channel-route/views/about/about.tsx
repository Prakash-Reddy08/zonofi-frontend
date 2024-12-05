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
        Please provide some basic details about the channel.
      </div>
      <IconSelector onChange={handleIconChange} />
      <Form />
    </div>
  );
};
