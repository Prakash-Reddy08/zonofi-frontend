import React, { createContext, useState } from 'react';
import { CommunicationSharedContext } from '../types';
export interface CommunicationDataContextProps {
  children: JSX.Element;
}

const initialState: CommunicationSharedContext = {
  route: 'channels',
};

export const CommunicationSharedDataContext = createContext<Record<string, any>>({});
export function CommunicationSharedDataProvider({ children }: CommunicationDataContextProps) {
  const [sharedContext, setSharedContext] = useState(initialState);
  return (
    <CommunicationSharedDataContext.Provider value={{ sharedContext, setSharedContext }}>
      {children}
    </CommunicationSharedDataContext.Provider>
  );
}
export default CommunicationSharedDataProvider;
