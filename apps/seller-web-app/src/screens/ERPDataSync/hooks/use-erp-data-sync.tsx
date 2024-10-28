import { useState } from 'react';

export const useERPDataSync = () => {
  const [showSetup, setShowSetup] = useState(true);

  return {
    showSetup,
    setShowSetup,
  };
};
