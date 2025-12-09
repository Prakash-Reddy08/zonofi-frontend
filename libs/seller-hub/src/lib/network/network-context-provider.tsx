import React, { createContext, useContext, useState } from 'react';

interface NetworkContextType {
  networkStatus: boolean;
  setNetworkStatus: React.Dispatch<React.SetStateAction<boolean>>;
}
const NetworkContext = createContext<NetworkContextType | null>(null);
export const NetworkContextProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [networkStatus, setNetworkStatus] = useState<boolean>(navigator.onLine);
  return (
    <NetworkContext.Provider
      value={{
        networkStatus,
        setNetworkStatus,
      }}
    >
      {children}
    </NetworkContext.Provider>
  );
};

export const useNetworkContext = () => {
  const ctx = useContext(NetworkContext);
  if (!ctx) {
    throw new Error(
      'useNotificationToast must be used inside NetworkContextProvider'
    );
  }
  return ctx;
};
