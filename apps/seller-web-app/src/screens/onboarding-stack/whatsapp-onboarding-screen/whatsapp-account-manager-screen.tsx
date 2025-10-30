import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import WhatsAppManager from './components/whatsapp-manager';
import './whatsapp-account-manager.scss';
import { UserList, useWhatsappManager } from './hooks/use-whatsapp-manager';
import {
  DeleteWabaAccountRequest,
  GetConnectedUsersApiResponse,
} from '@zonofi/seller-rtk-store';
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
  wabaCloudAccountCatalogColumn?: any;
  fetchDeletedUserEntry: (id: string) => void;
  makeWabaAsDefaultApi: (waConfigId: string, active: boolean) => void;
  disconnectWahaUser: (id: string) => void;
  updateWahaQrCodeApi: (id?: string, phoneNumber?: string) => void;
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
      varient: string;
    }>
  >;
  deleteWabaAccountApi?: (payload: DeleteWabaAccountRequest) => void;
  deleteWabaAccountApiResponse?: any;
  reSyncWhatsappCatalogue: (
    wabaId: string,
    enable: boolean,
    waConfigId: string
  ) => void;
  toggleWhatsappCatalogue: (
    waconfigId: string,
    enable: boolean,
    provider: string,
    wabaId: string
  ) => void;
  setOpenWabaDetailsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  onRefreshTemplate: (waConfigId: string) => Promise<void>;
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
  wabaColumns,
  wabaCloudAccountCatalogColumn,
  fetchDeletedUserEntry,
  makeWabaAsDefaultApi,
  disconnectWahaUser,
  updateWahaQrCodeApi,
  setWarningModal,
  deleteWabaAccountApi,
  deleteWabaAccountApiResponse,
  reSyncWhatsappCatalogue,
  toggleWhatsappCatalogue,
  setOpenWabaDetailsDrawer,
  onRefreshTemplate,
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
        wabaCloudAccountCatalogColumn={wabaCloudAccountCatalogColumn}
        fetchDeletedUserEntry={fetchDeletedUserEntry}
        makeWabaAsDefaultApi={makeWabaAsDefaultApi}
        disconnectWahaUser={disconnectWahaUser}
        updateWahaQrCodeApi={updateWahaQrCodeApi}
        setWarningModal={setWarningModal}
        deleteWabaAccountApi={deleteWabaAccountApi}
        deleteWabaAccountApiResponse={deleteWabaAccountApiResponse}
        reSyncWhatsappCatalogue={reSyncWhatsappCatalogue}
        toggleWhatsappCatalogue={toggleWhatsappCatalogue}
        setOpenWabaDetailsDrawer={setOpenWabaDetailsDrawer}
        onRefreshTemplate={onRefreshTemplate}
      />
    </ThemeProvider>
  );
};
