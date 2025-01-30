import React from 'react';
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
} from '@mui/material';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { WhatsAppAccountManagerProps } from '../whatsapp-account-manager-screen';
import { Spinner } from '@zonofi/commerce-common';
import { GetConnectedUsersApiResponse } from '@zonofi/seller-rtk-store';

export interface UsageData {
  marketingCentralBalance: number;
  marketingTemplateCredit: number;
  utilityCentralBalance: number;
  utilityTemplateCredit: number;
  authCentralBalance: number;
  authTemplateCredit: number;
  serviceCentralBalance: number;
  serviceTemplateCredit: number;
}

export interface WABAAccount {
  wabaId: string;
  displayName: string;
  whatsappNumber: string;
  messageLimit: number;
  serviceProvider: string;
  status: string;
}

export interface PersonalAccount {
  accountName: string;
  mobileNumber: string;
  status: string;
}

const WhatsAppManager: React.FC<WhatsAppAccountManagerProps> = ({
  isWabaOpen,
  isLinkWhatsappOpen,
  setIsWabaOpen,
  setIsLinkWhatsappOpen,
  getUserApiResponse,
  isLinkWahaLoading,
}) => {
  const usageData: UsageData = {
    marketingCentralBalance: 0.0,
    marketingTemplateCredit: 0.0,
    utilityCentralBalance: 0.0,
    utilityTemplateCredit: 0.0,
    authCentralBalance: 0.0,
    authTemplateCredit: 0.0,
    serviceCentralBalance: 0.0,
    serviceTemplateCredit: 0.0,
  };

  const UsageCard: React.FC<{ title: string; amount: number }> = ({
    title,
    amount,
  }) => (
    <div className="whatsapp-manager__usage-card">
      <Typography variant="subtitle2">{title}</Typography>
      <Typography className="amount">₹{amount.toFixed(2)}</Typography>
    </div>
  );

  return (
    <div className="whatsapp-manager">
      <Typography
        variant="h5"
        className="whatsapp-manager__title font-primary-semibold"
      >
        WhatsApp Account Manager
      </Typography>

      <section className="whatsapp-manager__usage font-primary">
        <span className="font-primary-semibold">Usage</span>
        <div className="whatsapp-manager__usage-grid">
          <UsageCard
            title="Marketing Central Balance"
            amount={usageData.marketingCentralBalance}
          />
          <UsageCard
            title="Marketing Template Credit Usage"
            amount={usageData.marketingTemplateCredit}
          />
          <UsageCard
            title="Utility Central Balance Usage"
            amount={usageData.utilityCentralBalance}
          />
          <UsageCard
            title="Utility Template Credit Usage"
            amount={usageData.utilityTemplateCredit}
          />
          <UsageCard
            title="Auth Central Balance Usage"
            amount={usageData.authCentralBalance}
          />
          <UsageCard
            title="Auth Template Credit Usage"
            amount={usageData.authTemplateCredit}
          />
          <UsageCard
            title="Service Central Balance Usage"
            amount={usageData.serviceCentralBalance}
          />
          <UsageCard
            title="Service Template Credit Usage"
            amount={usageData.serviceTemplateCredit}
          />
        </div>
      </section>

      <section className="whatsapp-manager__accounts font-primary">
        <div className="whatsapp-manager__accounts-header">
          <span className="font-primary-semibold">WABA Accounts</span>
          <div
            className="whatsapp-manager__accounts-connect-waba-button font-primary"
            onClick={() => {
              setIsWabaOpen(true);
            }}
          >
            <img src={Z_SVGS.Add} alt="add" />
            <span>Connect/Add WABA</span>
          </div>
        </div>
        <TableContainer
          component={Paper}
          className="whatsapp-manager__accounts-table"
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>WABA ID</TableCell>
                <TableCell>Display Name</TableCell>
                <TableCell>WhatsApp Number</TableCell>
                <TableCell>Message Limit</TableCell>
                <TableCell>Service Provider</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell colSpan={7}>
                  <Box className="empty-state">
                    <Typography>No WABA is linked yet</Typography>
                  </Box>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </section>

      <section className="whatsapp-manager__personal font-primary">
        <div className="whatsapp-manager__personal-header">
          <span className="font-primary-semibold">
            Personal WhatsApp Accounts
          </span>
          <div
            className="whatsapp-manager__personal-connect-waha-button"
            onClick={() => {
              setIsLinkWhatsappOpen(true);
            }}
          >
            <img src={Z_SVGS.Add} alt="add" />
            <span>Link With Existing Whatsapp</span>
          </div>
        </div>
        <TableContainer
          component={Paper}
          className="whatsapp-manager__accounts-table"
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Account Name</TableCell>
                <TableCell>Mobile Number</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {!isLinkWahaLoading ? (
                getUserApiResponse?.data?.map(
                  (user: GetConnectedUsersApiResponse) => {
                    return (
                      <TableRow>
                        <TableCell>{user?.displayName}</TableCell>
                        <TableCell>{user?.whatsappPhoneNo.slice(2)}</TableCell>
                        <TableCell>{user?.status}</TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    );
                  }
                )
              ) : (
                <Box className="empty-state">
                  <Spinner color="#32a7e8" size="medium" />
                </Box>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </section>
    </div>
  );
};

export default WhatsAppManager;

{
  /* <Box className="empty-state">
                      <Typography>
                        No personal WhatsApp account is linked yet
                      </Typography>
                    </Box> */
}
