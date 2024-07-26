import { useState } from 'react';

export const useERPDataSync = () => {
  const [showSetup, setShowSetup] = useState(false);

  return {
    showSetup,
    setShowSetup,
  };
};
