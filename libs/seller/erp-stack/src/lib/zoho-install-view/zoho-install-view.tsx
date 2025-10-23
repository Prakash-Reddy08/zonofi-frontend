import React, { useEffect, useMemo, useState } from 'react';
import './zoho-install-view.scss';
import {
  AllInclusiveTable,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { zohoApisTableConfig } from './zoho-table-config';
import {
  ErpSystemsAppEnum,
  getWorkspaceId,
  useAppSelector,
  useChangeApiKeyStatusMutation,
  useDeleteApiKeyMutation,
  useLazyGetCredentialsQuery,
} from '@zonofi/seller-rtk-store';
import { KebabMenu, ZoAvatar, ZoButton } from '@zonofi/zo-components';
import { getConfigValue } from '@zonofi/common';
export const ZohoInstallView = ({
  generateCredentialsResponse,
  onGenerateButtonClick,
}: {
  generateCredentialsResponse: any;
  onGenerateButtonClick: (app: ErpSystemsAppEnum) => void;
}) => {
  const columns = useReactTableCell(zohoApisTableConfig);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCredentials, getCredentialsResponse] = useLazyGetCredentialsQuery();
  const [changeApiKeyStatus, changeApiKeyStatusResponse] =
    useChangeApiKeyStatusMutation();
  const [deleteApiKey, deleteApiKeyResponse] = useDeleteApiKeyMutation();
  const [copied, setCopied] = useState('');

  const onCopyToClipboard = (id: string) => {
    navigator.clipboard.writeText(id);
  };
  const onChangeStatus = (id: string, isActive: boolean) => {
    changeApiKeyStatus({
      body: {
        sellerWorkspaceId: workspaceId,
        clientId: id,
        isActive,
      },
    });
  };
  const onDeleteApiKey = (id: string) => {
    deleteApiKey({
      clientId: id,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };
  const getCredentialsData = () => {
    return (
      getCredentialsResponse?.data?.records?.map((item, index) => {
        return {
          apiKey: item?.clientId,
          apiSecrect: item?.clientSecret,
          status: (
            <div
              className={`primary-font-regular api-key-status ${
                item?.isActive ? 'active' : 'inactive'
              }`}
            >
              {item?.isActive ? 'Active' : 'Deactivated'}
            </div>
          ),
          createdBy: (
            <div className="apps-integration-customer-detail primary-font-regular">
              <ZoAvatar title={item?.teamMember?.employeeName || 'Unknown'} />
              {item?.teamMember?.employeeName || 'Unknown'}
            </div>
          ),
          actions: (
            <KebabMenu
              options={[
                {
                  icon: SHARED_SVGS.CloneIcon,
                  text: 'Copy Key',
                  onClick: () => onCopyToClipboard(item?.clientId),
                },
                {
                  icon: SHARED_SVGS.CloneIcon,
                  text: 'Copy Secret',
                  onClick: () => onCopyToClipboard(item?.clientSecret),
                },
                {
                  icon: SHARED_SVGS.DeactivateIconRed,
                  text: item?.isActive ? 'Deactivate' : 'Activate',
                  onClick: () =>
                    onChangeStatus(item?.clientId, !item?.isActive),
                },
                {
                  icon: SHARED_SVGS.DeleteIcon,
                  text: 'Delete',
                  onClick: () => onDeleteApiKey(item?.clientId),
                },
              ]}
            />
          ),
        };
      }) || []
    );
  };
  const { customerLink, invoiceLink } = useMemo(() => {
    const appEnv = getConfigValue('APP_ENV') === 'QA' ? 'qa' : 'prod';
    const customerLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/zoho-books/customers/${workspaceId}`;
    const invoiceLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/zoho-books/invoices/${workspaceId}`;
    return { customerLink, invoiceLink };
  }, [workspaceId]);

  const copyWebhookLink = (link: string, type: string) => {
    onCopyToClipboard(link);
    setCopied(type);
    setTimeout(() => setCopied(''), 1500);
  };
  useEffect(() => {
    if (
      generateCredentialsResponse?.isSuccess ||
      deleteApiKeyResponse?.isSuccess ||
      changeApiKeyStatusResponse?.isSuccess
    ) {
      getCredentials({
        params: {
          sellerWorkspaceId: workspaceId,
          label: ErpSystemsAppEnum.ZOHO,
        },
      });
    }
  }, [
    generateCredentialsResponse,
    deleteApiKeyResponse,
    changeApiKeyStatusResponse,
  ]);
  useEffect(() => {
    getCredentials({
      params: {
        sellerWorkspaceId: workspaceId,
        label: ErpSystemsAppEnum.ZOHO,
      },
    });
  }, []);
  return (
    <div className="zoho-install-view">
      <div className="zoho-install-view-credentials-container">
        <div className="primary-font-semibold seller-font-size-medium">
          API Key's
        </div>
        {getCredentialsResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : getCredentialsResponse?.data?.records?.length === 0 ? (
          <EmptyViewNew
            text="Generate API Key to connect with your Zoho Account"
            imageUrl={SHARED_PNGS.EmptyApiKeys}
            button={
              <ZoButton
                className={`integration-detail-wrapper__install-button generate-button primary-font-semibold`}
                onClick={() => onGenerateButtonClick?.(ErpSystemsAppEnum.ZOHO)}
                label={'Generate Key'}
                startIcon={<img src={SHARED_SVGS.GenerateKey} alt="" />}
                isLoading={generateCredentialsResponse?.isLoading}
              />
            }
          />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getCredentialsData()}
            wrapperClassName="fixActionColumn"
          />
        )}
      </div>
      <div className="zoho-install-view-webhook-container">
        <div className="primary-font-semibold seller-font-size-medium">
          Web Hook URL
        </div>
        <div className="razor-pay-install-view-content-left-card-key-secret">
          <div className="razor-pay-install-view-content-left-card-key-secret-label primary-font-regular seller-font-size-regular">
            Customers
          </div>
          <div className="razor-pay-install-view-content-left-card-webhook-url-wrapper primary-font-regular seller-font-size-small">
            {customerLink}
            <div
              className="webhook-link-copy-btn"
              onClick={() => {
                copyWebhookLink(customerLink, 'Products');
              }}
            >
              {copied === 'Products' ? 'Copied!' : 'Copy Link'}
            </div>
          </div>
        </div>
        <div className="razor-pay-install-view-content-left-card-key-secret">
          <div className="razor-pay-install-view-content-left-card-key-secret-label primary-font-regular seller-font-size-regular">
            Invoices
          </div>
          <div className="razor-pay-install-view-content-left-card-webhook-url-wrapper primary-font-regular seller-font-size-small">
            {invoiceLink}
            <div
              className="webhook-link-copy-btn"
              onClick={() => {
                copyWebhookLink(invoiceLink, 'Invoices');
              }}
            >
              {copied === 'Invoices' ? 'Copied!' : 'Copy Link'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
