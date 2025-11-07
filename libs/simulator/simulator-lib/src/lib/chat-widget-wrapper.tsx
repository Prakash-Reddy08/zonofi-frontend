import React from 'react';
import {
  MobileWhatsappSimulator,
  WidgetContextProvider,
} from './simulator-components';

export const ChatWidgetWrapper: React.FC = () => {
  return (
    <WidgetContextProvider>
      <MobileWhatsappSimulator />
    </WidgetContextProvider>
  );
};
