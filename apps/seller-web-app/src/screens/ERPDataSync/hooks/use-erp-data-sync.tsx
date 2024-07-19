import { useState } from 'react';

export const useERPDataSync = () => {
  const [showList, setShowList] = useState(true);

  return {
    showList,
    setShowList,
  };
};
