import { Drawer } from '@mui/material';
import { SHARED_SVGS, Tooltip } from '@zonofi/shared';
import React from 'react';
import './zoho-install-instruction-drawer.scss';
export const ZohoInstallInstructionDrawer = ({
  onClose,
}: {
  onClose: () => void;
}) => {
  return (
    <Drawer
      open={true}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          backgroundColor: '#ecf0f5',
          width: '35%',
          overflow: 'hidden',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <div className="zoho-install-instruction-drawer-header primary-font-semibold seller-font-size-medium">
        Instructions
        <Tooltip title="Close" arrow>
          <div className="drawer-close-button">
            <img
              alt=""
              src={SHARED_SVGS.CloseCrossIcon}
              onClick={onClose}
              style={{ cursor: 'pointer' }}
            />
          </div>
        </Tooltip>
      </div>
      <div className="zoho-install-instruction-drawer-content">
        <div className="primary-font-bold seller-font-size-regular">
          Procedure to Configure Zoho Books Webhook and Workflow
        </div>
        <div className="zoho-install-instruction-drawer-content-step-wrapper">
          <div className="primary-font-semibold seller-font-size-regular">
            Step 1: Configure the Webhook
          </div>
          <ol className="primary-font-regular seller-font-size-regular webhook-instructions-ordered-list">
            <li>Log in to Zoho Books.</li>
            <li>Navigate to: Settings → Automation → Webhooks.</li>
            <li>
              Click + New Webhook and fill in the following details:
              <ol
                type="a"
                className="primary-font-regular seller-font-size-regular webhook-instructions-ordered-list"
              >
                <li>Name: Invoice Sync to Zotok</li>
                <li>Module: Invoice</li>
                <li>Method: POST</li>
                <li>
                  Custom Parameters: apiKey - enter the API key generated
                  earlier in Zotok
                </li>
                <li>
                  Secure Webhook: Check “I want to secure this webhook” and
                  enter the API secret generated in Zotok.
                </li>
              </ol>
            </li>
            <li>Save the webhook configuration.</li>
          </ol>
        </div>
        <div className="zoho-install-instruction-drawer-content-step-wrapper">
          <div className="primary-font-semibold seller-font-size-regular">
            Step 2: Create a Workflow rule
          </div>
          <ol className="primary-font-regular seller-font-size-regular webhook-instructions-ordered-list">
            <li>Navigate to: Settings → Automation → Workflow Rules.</li>
            <li>
              Click + New Workflow Rule and configure:
              <ol
                type="a"
                className="primary-font-regular seller-font-size-regular webhook-instructions-ordered-list"
              >
                <li>Workflow Rule Name: Invoice Sync to Zotok.</li>
                <li>Module: Invoice</li>
                <li>
                  Action Type (Trigger): When an invoice is Created or Updated
                </li>
                <li>Execute Workflow When: Any field is updated</li>
                <li>Execute When Record Is: Edited each time</li>
              </ol>
            </li>
            <li>
              Click Add New Criteria:
              <ol
                type="a"
                className="primary-font-regular seller-font-size-regular webhook-instructions-ordered-list"
              >
                <li>Select Add criteria for this workflow rule? → No</li>
                <li>Save the criteria.</li>
              </ol>
            </li>
            <li>
              Configure Immediate Action:
              <ol
                type="a"
                className="primary-font-regular seller-font-size-regular webhook-instructions-ordered-list"
              >
                <li>Type: Webhook</li>
                <li>Webhook: Select Invoice Sync to Zotok from the list.</li>
              </ol>
            </li>
            <li>Click Save to save the workflow rule.</li>
          </ol>
        </div>
        <div className="zoho-install-instruction-drawer-content-step-wrapper">
          <div className="primary-font-semibold seller-font-size-regular">
            Step 3: Test Your Workflow
          </div>
          <ol className="primary-font-regular seller-font-size-regular webhook-instructions-ordered-list">
            <li>Create a new invoice in Zoho Books.</li>
            <li>
              Verify that the webhook triggers correctly and sends the invoice
              data to Zotok.
            </li>
            <li>
              Confirm that the workflow executes the expected actions (e.g.,
              sales commission calculation and recording).
            </li>
          </ol>
        </div>
      </div>
    </Drawer>
  );
};
