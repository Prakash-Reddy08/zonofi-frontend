import React, { createContext, useState } from 'react';
import { rbacConfig } from '../rbac';
import { RBACConfig, SharedContext } from '../types';
export interface DataContextProps {
  children: JSX.Element;
}

const initialState: SharedContext = {
  route: '',
  orderId: 0,
};

export const SharedDataContext = createContext<Record<string, any>>({});
export function SharedDataProvider({ children }: DataContextProps) {
  const [sharedContext, setSharedContext] = useState(initialState);

  return (
    <SharedDataContext.Provider value={{ sharedContext, setSharedContext }}>
      {children}
    </SharedDataContext.Provider>
  );
}
export default SharedDataProvider;
