import React, { useState } from 'react';

export const useHtmlTemplateContainer = () => {
  const [isCode, setIsCode] = useState<boolean>(true);

  return {
    isCode,
    setIsCode,
  };
};
