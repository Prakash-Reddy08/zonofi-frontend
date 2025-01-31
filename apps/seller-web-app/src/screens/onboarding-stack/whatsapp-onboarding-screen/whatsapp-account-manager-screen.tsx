import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import WhatsAppManager from './components/whatsapp-manager';
import './whatsapp-account-manager.scss';
import { UserList, useWhatsappManager } from './hooks/use-whatsapp-manager';
import { GetConnectedUsersApiResponse } from '@zonofi/seller-rtk-store';
export interface WhatsAppAccountManagerProps {
  isWabaOpen: boolean;
  isLinkWhatsappOpen: boolean;
  setIsWabaOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsLinkWhatsappOpen: React.Dispatch<React.SetStateAction<boolean>>;
  connectedUserData: GetConnectedUsersApiResponse[];
  isDataLoading?: boolean;
  isLinkWahaLoading?: boolean;
  wahaColumns?: any;
  wabaColumns?: any;
}

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    background: {
      default: '#f5f5f5',
    },
  },
});

export const WhatsAppAccountManager: React.FC<WhatsAppAccountManagerProps> = ({
  isWabaOpen,
  isLinkWhatsappOpen,
  setIsWabaOpen,
  setIsLinkWhatsappOpen,
  connectedUserData,
  isDataLoading,
  wahaColumns,
  wabaColumns
}) => {
  const { isConnectedUsersListLoading } = useWhatsappManager();
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <WhatsAppManager
        isWabaOpen={isWabaOpen}
        isLinkWhatsappOpen={isLinkWhatsappOpen}
        setIsWabaOpen={setIsWabaOpen}
        setIsLinkWhatsappOpen={setIsLinkWhatsappOpen}
        isLinkWahaLoading={isConnectedUsersListLoading}
        connectedUserData={connectedUserData}
        isDataLoading={isDataLoading}
        wahaColumns={wahaColumns}
        wabaColumns={wabaColumns}
      />
    </ThemeProvider>
  );
};
