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
  useAddOrgIdMutation,
  useAppSelector,
  useChangeApiKeyStatusMutation,
  useDeleteApiKeyMutation,
  useGetZohoAuthStateMutation,
  useLazyGetCredentialsQuery,
  useLazyGetZohoAuthUrlQuery,
} from '@zonofi/seller-rtk-store';
import {
  KebabMenu,
  ZoAvatar,
  ZoButton,
  ZoInputText,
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

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [orgId, setOrgId] = useState('');
  const [addOrgIdAPI, addOrgIdAPIResponse] = useAddOrgIdMutation();
  const [getZohoAuthStateAPI, getZohoAuthStateAPIResponse] =
    useGetZohoAuthStateMutation();
  const [getZohoAuthUrlAPI] = useLazyGetZohoAuthUrlQuery();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOrgIdError, setIsOrgIdError] = useState(false);
  const [isEditOrgId, setIsEditOrgId] = useState(false);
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
                  icon: item?.isActive
                    ? SHARED_SVGS.ToggleOff
                    : SHARED_SVGS.EnableIcon,
                  text: item?.isActive ? 'Deactivate' : 'Activate',
                  fontColor: item?.isActive ? '#DD360C' : '',
                  onClick: () =>
                    onChangeStatus(item?.clientId, !item?.isActive),
                },
                {
                  icon: SHARED_SVGS.DeleteNewIcon,
                  text: 'Delete',
                  // onClick: () => onDeleteApiKey(item?.clientId),
                  onClick: () => {
                    setSelectedClientId(item?.clientId);
                    setShowDeleteModal(true);
                  },
                  fontColor: '#DD360C',
                },
              ]}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            />
          ),
        };
      }) || []
    );
  };
  const handleZohoAuth = async () => {
    let authUrl = '';
    await getZohoAuthUrlAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    })
      .unwrap()
      .then((data) => {
        authUrl = data.url;
      })
      .catch((error) => {
        console.log('error', error);
      });
    if (!authUrl) return;
    // Open popup window centered on screen
    const width = 600;
    const height = 700;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;

    const popup = window.open(
      authUrl,
      'ZohoAuth',
      `width=${width},height=${height},left=${left},top=${top}`
    );

    if (!popup) {
      alert('Please allow popups for this site.');
      return;
    }
    const popupChecker = setInterval(() => {
      if (popup.closed) {
        clearInterval(popupChecker);
        getZohoAuthStateAPI({
          params: {
            sellerWorkspaceId: workspaceId,
          },
        });
      }
    }, 500);
  };
  const {
    customerLink,
    invoiceLink,
    productsLink,
    creditNotesLink,
    paymentLink,
    orderInboundLink,
  } = useMemo(() => {
    const appEnv = getConfigValue('APP_ENV') === 'QA' ? 'qa' : 'prod';
    const customerLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/webhooks/zoho-books/customers/${workspaceId}`;
    const invoiceLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/webhooks/zoho-books/invoices/${workspaceId}`;
    const productsLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/webhooks/zoho-books/products/${workspaceId}`;
    const creditNotesLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/webhooks/zoho-books/credit-notes/${workspaceId}`;
    const paymentLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/webhooks/zoho-books/payments/${workspaceId}`;
    const orderInboundLink = `https://api-${appEnv}.zono.digital/erp-integration/api/zoho/webhooks/zoho-books/order-inbound/${workspaceId}`;
    return {
      customerLink,
      invoiceLink,
      productsLink,
      creditNotesLink,
      paymentLink,
      orderInboundLink,
    };
  }, [workspaceId]);

  const copyWebhookLink = (link: string, type: string) => {
    onCopyToClipboard(link);
    setCopied(type);
    setTimeout(() => setCopied(''), 1500);
  };
  const handleVerifyAndSave = () => {
    if (!orgId) return;
    addOrgIdAPI({
      body: {
        organizationId: orgId,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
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
  useEffect(() => {
    if (addOrgIdAPIResponse?.isSuccess) {
      triggerToastMessage({
        message: 'Organization ID Authenticated Successfully!',
        type: 'success',
      });
      getZohoAuthStateAPI({
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
    if (addOrgIdAPIResponse?.isError) {
      setIsOrgIdError(true);
    }
  }, [addOrgIdAPIResponse]);
  useEffect(() => {
    getZohoAuthStateAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);
  useEffect(() => {
    if (getZohoAuthStateAPIResponse?.isSuccess) {
      setIsAuthenticated(getZohoAuthStateAPIResponse?.data?.isAuthorized);
      setOrgId(getZohoAuthStateAPIResponse?.data?.organizationId);
      if (getZohoAuthStateAPIResponse?.data?.organizationId) {
        setIsEditOrgId(false);
      }
    }
  }, [getZohoAuthStateAPIResponse]);
  return (
    <>
      <div className="zoho-install-view">
        <div className="zoho-install-view-auth-container">
          <div className="primary-font-semibold seller-font-size-medium">
            Authentication
          </div>
          {!isAuthenticated ? (
            <div className="zoho-install-view-auth-container-content">
              <div className="primary-font-regular seller-font-size-medium">
                Sign In into Zoho Books to continue authentication
              </div>
              <ZoButton
                onClick={handleZohoAuth}
                className={`integration-detail-wrapper__install-button generate-button primary-font-semibold`}
                label={'Authenticate'}
              />
            </div>
          ) : (
            <div className="zoho-install-view-auth-container-authorized">
              <div className="zoho-install-view-auth-container-authorized-card">
                <div className="zoho-install-view-auth-container-authorized-card-logo">
                  <img src={SHARED_SVGS.ConnectIconWhite} alt="" />
                </div>
                <div className="zoho-install-view-auth-container-authorized-card-info">
                  <div className="primary-font-regular seller-font-size-medium">
                    Zoho Books is connected with ZöTok
                  </div>
                  <div className="primary-font-regular seller-font-size-medium zoho-install-view-auth-container-authorized-card-info-subtext">
                    on 28th Oct 2025
                    <span>
                      <img
                        src={SHARED_SVGS.SuccessTickIcon}
                        width={12}
                        alt=""
                      />
                      Authorized
                    </span>
                  </div>
                </div>
                <ZoButton
                  onClick={handleZohoAuth}
                  variant="secondary"
                  size="small"
                  label={'Relink'}
                  startIcon={<img src={SHARED_SVGS.ConnectBlueIcon} alt="" />}
                />
              </div>
              <div className="zoho-install-view-auth-container-authorized-card org-id-container">
                {isEditOrgId ||
                !getZohoAuthStateAPIResponse?.data?.organizationId ? (
                  <ZoInputText
                    required
                    title="Organization ID"
                    error={isOrgIdError}
                    helperText={
                      isOrgIdError
                        ? 'Invalid organization ID. Please enter correct Zoho ID'
                        : undefined
                    }
                    helperTextProps={{
                      style: {
                        color: '#DD360C',
                      },
                    }}
                    inputFieldProps={{
                      placeholder: 'Enter ID',
                      onChange: (e) => {
                        setIsOrgIdError(false);
                        setOrgId(e.target.value);
                      },
                      value: orgId,
                    }}
                    name=""
                    onBlur={(e) => {}}
                    endAdornment={
                      <ZoButton
                        variant="secondary"
                        size="small"
                        label={'Verify Id'}
                        onClick={handleVerifyAndSave}
                        isLoading={addOrgIdAPIResponse?.isLoading}
                        style={{
                          border: 'none',
                        }}
                      />
                    }
                  />
                ) : (
                  // {getZohoAuthStateAPIResponse?.data?.orgName && (
                  //   <div className="org-connected-text primary-font-regular seller-font-size-small">
                  //     Organization Name:{' '}
                  //     {getZohoAuthStateAPIResponse?.data?.orgName}
                  //   </div>
                  // )}}
                  <div className="org-id-verified">
                    <div className="org-id-verified-left">
                      <div className="org-id-verified-left-label primary-font-regular seller-font-size-small">
                        Organization ID <span className="required">*</span>
                      </div>
                      <div className="org-id-verified-left-value primary-font-regular seller-font-size-medium">
                        {getZohoAuthStateAPIResponse?.data?.organizationId}
                        <span>
                          <img
                            src={SHARED_SVGS.SuccessTickIcon}
                            width={12}
                            alt=""
                          />
                          Verified
                        </span>
                      </div>
                    </div>
                    <ZoButton
                      variant="secondary"
                      size="small"
                      label={'Edit'}
                      startIcon={<img src={SHARED_SVGS.EditIconBlue} alt="" />}
                      onClick={() => setIsEditOrgId(true)}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="zoho-install-view-credentials-container">
          <div className="zoho-install-view-credentials-container-header">
            <div className="primary-font-semibold seller-font-size-medium">
              API Key's{' '}
              {getCredentialsResponse?.data?.records?.length ? (
                <span className="api-key-count">
                  ({getCredentialsResponse.data.records.length})
                </span>
              ) : null}
            </div>
            {(getCredentialsResponse?.data?.records?.length || 0) > 0 && (
              <ZoButton
                className="integration-detail-wrapper__install-button generate-button primary-font-semibold"
                onClick={() => onGenerateButtonClick?.(ErpSystemsAppEnum.ZOHO)}
                label="Generate Key"
                startIcon={<img src={SHARED_SVGS.GenerateKey} alt="" />}
                isLoading={generateCredentialsResponse?.isLoading}
              />
            )}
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
              textContainerStyles={{
                gap: '4px',
              }}
            />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getCredentialsData()}
              wrapperClassName="fixActionColumn zoho-install-view-table"
            />
          )}
        </div>
        <div className="zoho-install-view-webhook-container">
          <div className="primary-font-semibold seller-font-size-medium zoho-install-view-webhook-container-heading">
            Web Hook URL
            <div
              className="zoho-webhook-instruction-btn seller-font-size-regular"
              onClick={() => setOpenInstructions(true)}
            >
              Instructions
            </div>
          </div>
          <div className="zoho-install-view-webhook-container-url-wrapper-header primary-font-semibold seller-font-size-regular">
            <div className="zoho-install-view-webhook-container-url-wrapper-header-label">
              Web Hook Name
            </div>
            <div className="zoho-install-view-webhook-container-url-wrapper-header-url">
              URL
            </div>
          </div>
          <div className="zoho-install-view-webhook-container-url-wrapper-bodyContent primary-font-semibold seller-font-size-small">
            <div className="zoho-install-view-webhook-container-url-wrapper primary-font-regular seller-font-size-regular">
              <div className="zoho-install-view-webhook-container-url-wrapper-label">
                Customers
              </div>
              <div className="zoho-install-view-webhook-container-url-wrapper-url">
                {customerLink}
                <ZoTooltip
                  title={copied === 'Customers' ? 'Copied!' : 'Copy'}
                  hideIcon
                  placement="bottom"
                >
                  <img
                    src={
                      copied === 'Customers'
                        ? SHARED_SVGS.AcceptTick
                        : SHARED_SVGS.Copy
                    }
                    width={16}
                    height={16}
                    alt=""
                    className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                    onClick={() => copyWebhookLink(customerLink, 'Customers')}
                  />
                </ZoTooltip>
              </div>
              {/* <div
                className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                onClick={() => {
                  copyWebhookLink(customerLink, 'Customers');
                }}
              >
                {copied === 'Customers' ? 'Copied!' : 'Copy Link'}
              </div> */}
            </div>
            <div className="zoho-install-view-webhook-container-url-wrapper primary-font-regular seller-font-size-regular">
              <div className="zoho-install-view-webhook-container-url-wrapper-label">
                Invoices
              </div>
              <div className="zoho-install-view-webhook-container-url-wrapper-url">
                {invoiceLink}
                <ZoTooltip
                  title={copied === 'Invoices' ? 'Copied!' : 'Copy'}
                  hideIcon
                  placement="bottom"
                >
                  <img
                    src={
                      copied === 'Invoices'
                        ? SHARED_SVGS.AcceptTick
                        : SHARED_SVGS.Copy
                    }
                    width={16}
                    height={16}
                    alt=""
                    className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                    onClick={() => copyWebhookLink(invoiceLink, 'Invoices')}
                  />
                </ZoTooltip>
              </div>
              {/* <div
                className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                onClick={() => {
                  copyWebhookLink(invoiceLink, 'Invoices');
                }}
              >
                {copied === 'Invoices' ? 'Copied!' : 'Copy Link'}
              </div> */}
            </div>
            <div className="zoho-install-view-webhook-container-url-wrapper primary-font-regular seller-font-size-regular">
              <div className="zoho-install-view-webhook-container-url-wrapper-label">
                Products
              </div>
              <div className="zoho-install-view-webhook-container-url-wrapper-url">
                {productsLink}
                <ZoTooltip
                  title={copied === 'Products' ? 'Copied!' : 'Copy'}
                  hideIcon
                  placement="bottom"
                >
                  <img
                    src={
                      copied === 'Products'
                        ? SHARED_SVGS.AcceptTick
                        : SHARED_SVGS.Copy
                    }
                    width={16}
                    height={16}
                    alt=""
                    className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                    onClick={() => copyWebhookLink(productsLink, 'Products')}
                  />
                </ZoTooltip>
              </div>
              {/* <div
                className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                onClick={() => {
                  copyWebhookLink(productsLink, 'Products');
                }}
              >
                {copied === 'Products' ? 'Copied!' : 'Copy Link'}
              </div> */}
            </div>
            <div className="zoho-install-view-webhook-container-url-wrapper primary-font-regular seller-font-size-regular">
              <div className="zoho-install-view-webhook-container-url-wrapper-label">
                Credit Notes
              </div>
              <div className="zoho-install-view-webhook-container-url-wrapper-url">
                {creditNotesLink}
                <ZoTooltip
                  title={copied === 'CreditNotes' ? 'Copied!' : 'Copy'}
                  hideIcon
                  placement="bottom"
                >
                  <img
                    src={
                      copied === 'CreditNotes'
                        ? SHARED_SVGS.AcceptTick
                        : SHARED_SVGS.Copy
                    }
                    width={16}
                    height={16}
                    alt=""
                    className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                    onClick={() =>
                      copyWebhookLink(creditNotesLink, 'CreditNotes')
                    }
                  />
                </ZoTooltip>
              </div>
              {/* <div
                className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                onClick={() => {
                  copyWebhookLink(creditNotesLink, 'CreditNotes');
                }}
              >
                {copied === 'CreditNotes' ? 'Copied!' : 'Copy Link'}
              </div> */}
            </div>
            <div className="zoho-install-view-webhook-container-url-wrapper primary-font-regular seller-font-size-regular">
              <div className="zoho-install-view-webhook-container-url-wrapper-label">
                Payments
              </div>
              <div className="zoho-install-view-webhook-container-url-wrapper-url">
                {paymentLink}
                <ZoTooltip
                  title={copied === 'Payments' ? 'Copied!' : 'Copy'}
                  hideIcon
                  placement="bottom"
                >
                  <img
                    src={
                      copied === 'Payments'
                        ? SHARED_SVGS.AcceptTick
                        : SHARED_SVGS.Copy
                    }
                    width={16}
                    height={16}
                    alt=""
                    className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                    onClick={() => copyWebhookLink(paymentLink, 'Payments')}
                  />
                </ZoTooltip>
              </div>
              {/* <div
                className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
                onClick={() => {
                  copyWebhookLink(paymentLink, 'Payments');
                }}
              >
                {copied === 'Payments' ? 'Copied!' : 'Copy Link'}
              </div> */}
            </div>
            {/* <div className="zoho-install-view-webhook-container-url-wrapper primary-font-regular seller-font-size-small">
            <div className="zoho-install-view-webhook-container-url-wrapper-label">
              Order Inbound
            </div>
            <div className="zoho-install-view-webhook-container-url-wrapper-url">
              {orderInboundLink}
            </div>
            <div
              className="zoho-install-view-webhook-container-url-wrapper-copy-btn"
              onClick={() => {
                copyWebhookLink(orderInboundLink, 'OrderInboundLink');
              }}
            >
              {copied === 'OrderInboundLink' ? 'Copied!' : 'Copy Link'}
            </div>
          </div> */}
          </div>
        </div>
      </div>
      {openInstructions && (
        <ZohoInstallInstructionDrawer
          onClose={() => setOpenInstructions(false)}
        />
      )}

      {showDeleteModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: '10px',
              padding: '24px',
              width: '360px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              textAlign: 'center',
            }}
          >
            <p style={{ margin: 0, padding: '0 0 20px' }}>
              <img src={SHARED_PNGS.ZohoDeleteIcon} />
            </p>
            <h3
              className="primary-font-semibold"
              style={{ margin: 0, padding: '0 0 3px', fontSize: '20px' }}
            >
              Delete API Key
            </h3>
            <p
              className="primary-font-regular"
              style={{
                margin: 0,
                padding: '0 0 20px',
                color: '#595959',
                fontSize: '14px',
              }}
            >
              Are you sure you want to delete the API Key?
            </p>
            <div
              style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}
            >
              <ZoButton
                label="Cancel"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedClientId(null);
                }}
                style={{
                  backgroundColor: '#fff',
                  border: '1px solid #32A7E8',
                  color: '#32A7E8',
                  fontWeight: 600,
                }}
              />
              <ZoButton
                label="Delete"
                onClick={() => {
                  if (selectedClientId) {
                    onDeleteApiKey(selectedClientId);
                  }
                  setShowDeleteModal(false);
                  setSelectedClientId(null);
                }}
                style={{
                  backgroundColor: '#DD360C',
                  color: '#fff',
                  fontWeight: 600,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
