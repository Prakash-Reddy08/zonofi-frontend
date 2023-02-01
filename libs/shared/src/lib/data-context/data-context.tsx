import React, { createContext, useState } from 'react';
export interface DataContextProps {
  children: JSX.Element;
}
export const SharedDataContext = createContext<Record<string, any>>({});
export function SharedDataProvider({ children }: DataContextProps) {
  const [sharedContext, setSharedContext] = useState('');
  return (
    <SharedDataContext.Provider value={{ sharedContext, setSharedContext }}>
      {children}
    </SharedDataContext.Provider>
  );
}
export default SharedDataProvider;
