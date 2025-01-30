import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import WhatsAppManager from './components/whatsapp-manager';
import './whatsapp-account-manager.scss';
import { UserList, useWhatsappManager } from './hooks/use-whatsapp-manager';
export interface WhatsAppAccountManagerProps {
  isWabaOpen: boolean;
  isLinkWhatsappOpen: boolean;
  setIsWabaOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsLinkWhatsappOpen: React.Dispatch<React.SetStateAction<boolean>>;
  userList: UserList[];
  isLinkWahaLoading?: boolean;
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
  userList,
}) => {

  const {isConnectedUsersListLoading} = useWhatsappManager()
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <WhatsAppManager
        isWabaOpen={isWabaOpen}
        isLinkWhatsappOpen={isLinkWhatsappOpen}
        setIsWabaOpen={setIsWabaOpen}
        setIsLinkWhatsappOpen={setIsLinkWhatsappOpen}
        userList={userList}
        isLinkWahaLoading={isConnectedUsersListLoading}
      />
    </ThemeProvider>
  );
};
