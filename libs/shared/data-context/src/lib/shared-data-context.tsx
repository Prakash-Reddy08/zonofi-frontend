import React, { createContext, useState } from 'react';
export interface SharedDataContextProps {
  children: JSX.Element;
}
export const DataContext = createContext<Record<string, any>>({});
export function DataProvider({ children }: SharedDataContextProps) {
  const [remoteRoute, setRemoteRoute] = useState('');
  console.log(remoteRoute, 'shared route');
  return (
    <DataContext.Provider value={{ remoteRoute, setRemoteRoute }}>
      {children}
    </DataContext.Provider>
  );
}
export default DataProvider;
