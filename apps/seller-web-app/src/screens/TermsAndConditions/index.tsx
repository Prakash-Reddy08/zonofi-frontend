import React from 'react';

export const TermsAndConditionsLayout: React.FC = () => {
  return (
    <iframe
      src="https://www.zonoapp.com/terms-of-use.html"
      width="100%"
      height="100%"
      frameBorder={0}
      style={{ border: 0, width: '100vw', height: '100vh' }}
      title="Terms and Conditions"
    />
  );
};
