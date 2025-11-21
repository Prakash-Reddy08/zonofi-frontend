import React, { useState } from 'react';

export const useHtmlTemplateContainer = () => {
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');

  return {
    activeTab,
    setActiveTab,
  };
};
