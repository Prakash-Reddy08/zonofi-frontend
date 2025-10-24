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
import {
  KebabMenu,
  ZoAvatar,
  ZoButton,
  ZoTooltip,
} from '@zonofi/zo-components';
import { getConfigValue } from '@zonofi/common';
import { ZohoInstallInstructionDrawer } from './zoho-install-instruction-drawer';
import { TypeOptions } from 'react-toastify';
export const ZohoInstallView = ({
  generateCredentialsResponse,
  onGenerateButtonClick,
  triggerToastMessage,
}: {
  generateCredentialsResponse: any;
  onGenerateButtonClick: (app: ErpSystemsAppEnum) => void;
  triggerToastMessage: ({
    message,
    type,
  }: {
    message: string;
    type: TypeOptions;
  }) => void;
}) => {
  const columns = useReactTableCell(zohoApisTableConfig);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCredentials, getCredentialsResponse] = useLazyGetCredentialsQuery();
  const [changeApiKeyStatus, changeApiKeyStatusResponse] =
    useChangeApiKeyStatusMutation();
  const [deleteApiKey, deleteApiKeyResponse] = useDeleteApiKeyMutation();
  const [copied, setCopied] = useState('');
  const [openInstructions, setOpenInstructions] = useState(false);
  const [copiedTableCredential, setCopiedTableCredential] = useState('');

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
  const onCopyTableCredentials = (id: string) => {
    onCopyToClipboard(id);
    setCopiedTableCredential(id);
    setTimeout(() => {
      setCopiedTableCredential('');
    }, 1500);
  };
  const getCredentialsData = () => {
    return (
      getCredentialsResponse?.data?.records?.map((item, index) => {
        return {
          apiKey: (
            <div className="primary-font-regular seller-font-size-regular zoho-credentials-table-item">
              {item?.clientId}{' '}
              <ZoTooltip title="Copy" hideIcon placement="bottom">
                <img
                  src={
                    copiedTableCredential === item?.clientId
                      ? SHARED_SVGS.AcceptTick
                      : SHARED_SVGS.Copy
                  }
                  width={16}
                  height={16}
                  alt=""
                  onClick={() => {
                    onCopyTableCredentials(item?.clientId);
                  }}
                />
              </ZoTooltip>
            </div>
          ),
          apiSecrect: (
            <div className="primary-font-regular seller-font-size-regular zoho-credentials-table-item">
              {item?.clientSecret}{' '}
              <ZoTooltip title="Copy" hideIcon placement="bottom">
                <img
                  src={
                    copiedTableCredential === item?.clientSecret
                      ? SHARED_SVGS.AcceptTick
                      : SHARED_SVGS.Copy
                  }
                  width={16}
                  height={16}
                  alt=""
                  onClick={() => {
                    onCopyTableCredentials(item?.clientSecret);
                  }}
                />
              </ZoTooltip>
            </div>
          ),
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
                  icon: SHARED_SVGS.TrashIconNew,
                  text: 'Delete',
                  onClick: () => onDeleteApiKey(item?.clientId),
                  fontColor: '#DD360C',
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
  useEffect(() => {
    if (deleteApiKeyResponse?.isSuccess) {
      triggerToastMessage({
        message: 'API key Deleted',
        type: 'success',
      });
    }
  }, [deleteApiKeyResponse]);
  useEffect(() => {
    if (changeApiKeyStatusResponse?.isSuccess) {
      triggerToastMessage({
        message: changeApiKeyStatusResponse?.originalArgs?.body?.isActive
          ? 'API key activated'
          : 'API key deactivated',
        type: 'success',
      });
    }
  }, [changeApiKeyStatusResponse]);
  return (
    <>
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
                  onClick={() =>
                    onGenerateButtonClick?.(ErpSystemsAppEnum.ZOHO)
                  }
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
          <div className="primary-font-semibold seller-font-size-medium zoho-install-view-webhook-container-heading">
            Web Hook URL
            <div
              className="zoho-webhook-instruction-btn"
              onClick={() => setOpenInstructions(true)}
            >
              Instructions
            </div>
          </div>
          <div className="zoho-install-view-webhook-container-url-wrapper primary-font-regular seller-font-size-small">
            <div className="zoho-install-view-webhook-container-url-wrapper-label">
              Customer
            </div>
            <div className="zoho-install-view-webhook-container-url-wrapper-url">
              {customerLink}
            </div>
            <div
              className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
              onClick={() => {
                copyWebhookLink(customerLink, 'Customers');
              }}
            >
              {copied === 'Customers' ? 'Copied!' : 'Copy Link'}
            </div>
          </div>
          <div className="zoho-install-view-webhook-container-url-wrapper primary-font-regular seller-font-size-small">
            <div className="zoho-install-view-webhook-container-url-wrapper-label">
              Invoice
            </div>
            <div className="zoho-install-view-webhook-container-url-wrapper-url">
              {invoiceLink}
            </div>
            <div
              className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
              onClick={() => {
                copyWebhookLink(invoiceLink, 'Invoices');
              }}
            >
              {copied === 'Invoices' ? 'Copied!' : 'Copy Link'}
            </div>
          </div>
        </div>
      </div>
      {openInstructions && (
        <ZohoInstallInstructionDrawer
          onClose={() => setOpenInstructions(false)}
        />
      )}
    </>
  );
};
