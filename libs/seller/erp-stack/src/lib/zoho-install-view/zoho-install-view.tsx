import React, { useEffect, useMemo, useState } from 'react';
import './zoho-install-view.scss';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { zohoApisTableConfig } from './zoho-table-config';
import {
  ErpSystemsAppEnum,
  getWorkspaceId,
  useAppSelector,
  useChangeApiKeyStatusMutation,
  useDeleteApiKeyMutation,
  useGenerateCredentialsMutation,
  useLazyGetCredentialsQuery,
} from '@zonofi/seller-rtk-store';
import { KebabMenu, ZoAvatar } from '@zonofi/zo-components';
import { EmptyView } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/common';
export const ZohoInstallView = ({
  generateCredentialsResponse,
}: {
  generateCredentialsResponse: any;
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
  const { productLink, invoiceLink } = useMemo(() => {
    const appEnv = getConfigValue('APP_ENV') === 'QA' ? 'qa' : 'prod';
    const productLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/zoho-books/customers/${workspaceId}`;
    const invoiceLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/zoho-books/invoices/${workspaceId}`;
    return { productLink, invoiceLink };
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
          <EmptyView header="No Data Found" image={''} />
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
            Products
          </div>
          <div className="razor-pay-install-view-content-left-card-webhook-url-wrapper primary-font-regular seller-font-size-small">
            {productLink}
            <div
              className="webhook-link-copy-btn"
              onClick={() => {
                copyWebhookLink(productLink, 'Products');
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
                copyWebhookLink(productLink, 'Invoices');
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
