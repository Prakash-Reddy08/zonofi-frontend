import { PropsWithChildren } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';

const RouterChecker: React.FC<PropsWithChildren> = ({ children }) => {
  try {
    useLocation(); // Test if router context exists
    return children; // Router context exists, use it
  } catch {
    return <BrowserRouter>{children}</BrowserRouter>; // No context, provide one
  }
};

export const SafeRouterProvider: React.FC<PropsWithChildren> = ({
  children,
}) => <RouterChecker>{children}</RouterChecker>;
