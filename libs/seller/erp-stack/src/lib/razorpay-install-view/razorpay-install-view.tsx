import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import React, { useEffect, useMemo, useState } from 'react';
import './razorpay-install-view.scss';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetRazorPayCredentialsQuery,
  useUpdateRazorPayCredentialsMutation,
} from '@zonofi/seller-rtk-store';
import { LoadingSpinner, SHARED_SVGS } from '@zonofi/shared';
import { TypeOptions } from 'react-toastify';
import { triggerToast } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/common';

export const RazorPayInstallView: React.FC = () => {
  const [keyId, setKeyId] = React.useState('');
  const [keySecret, setKeySecret] = React.useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [updateRazorPayCredentials, updateRazorPayCredentialsResponse] =
    useUpdateRazorPayCredentialsMutation();
  const [getCredentialsAPI, getCredentialsAPIResponse] =
    useLazyGetRazorPayCredentialsQuery();
  const [isMaskedView, setIsMaskedView] = React.useState(false);
  const [copied, setCopied] = useState(false);
  const triggerToastMessage = ({
    message,
    type,
  }: {
    message: string;
    type: TypeOptions;
  }) => {
    triggerToast({
      title: message,
      options: {
        type,
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        position: 'top-center',
        theme: 'dark',
        closeButton: false,
        className: 'primary-font-regular seller-font-size-regular',
        style: {
          width: 'fit-content',
          minWidth: 'unset',
          maxWidth: '100%',
          height: 'fit-content',
          minHeight: 'unset',
          maxHeight: '100%',
        },
        icon(props) {
          return props.type === 'success' ? (
            <SHARED_SVGS.VerificationSuccess />
          ) : (
            <SHARED_SVGS.ErrorIconRed />
          );
        },
      },
      showDefault: true,
    });
  };
  useEffect(() => {
    getCredentialsAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);
  useEffect(() => {
    if (getCredentialsAPIResponse.isSuccess) {
      setKeyId(getCredentialsAPIResponse.data.key_id || '');
      setKeySecret(getCredentialsAPIResponse.data.key_secret || '');
      if (
        getCredentialsAPIResponse.data.key_id &&
        getCredentialsAPIResponse.data.key_secret
      ) {
        setIsMaskedView(true);
      }
    }
  }, [getCredentialsAPIResponse]);
  const apiEndpoint =
    getConfigValue('API_ENDPOINT') || 'https://api-qa.zotok.ai';
  const link = `${apiEndpoint}/commerce-v2/razorpay/${workspaceId}`;
  const onSuccess = () => {
    triggerToastMessage({
      message: 'Credentials saved successfully',
      type: 'success',
    });
    getCredentialsAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };
  return getCredentialsAPIResponse.isFetching ? (
    <div className="razorpay-app-loading-spinner">
      <LoadingSpinner size={'large'} />
    </div>
  ) : (
    <div className="razor-pay-install-view">
      <div className="razor-pay-install-view-header primary-font-semibold seller-font-size-medium">
        Please provide your API keys for successful integration
      </div>
      <div className="razor-pay-install-view-content">
        <div className="razor-pay-install-view-content-left">
          <div className="razor-pay-install-view-content-left-card">
            <div className="razor-pay-install-view-content-left-card-header primary-font-semibold seller-font-size-regular">
              {isMaskedView ? (
                <>
                  API Key{' '}
                  <div className="razor-pay-install-view-content-left-card-header-linked primary-font-regular seller-font-size-regular">
                    Linked
                  </div>
                </>
              ) : (
                "Enter your API key's here"
              )}
            </div>
            {isMaskedView ? (
              <>
                <div className="razor-pay-install-view-content-left-card-key-id">
                  <div className="razor-pay-install-view-content-left-card-key-id-label primary-font-regular seller-font-size-regular">
                    Key Id
                  </div>
                  <div className="razor-pay-install-view-content-left-card-key-id-value primary-font-regular seller-font-size-medium">
                    {keyId.slice(-4).padStart(keyId.length, 'X')}
                  </div>
                </div>
                <div className="razor-pay-install-view-content-left-card-key-secret">
                  <div className="razor-pay-install-view-content-left-card-key-secret-label primary-font-regular seller-font-size-regular">
                    Key Secret
                  </div>
                  <div className="razor-pay-install-view-content-left-card-key-secret-value primary-font-regular seller-font-size-medium">
                    {keySecret.slice(-4).padStart(keySecret.length, 'X')}
                  </div>
                </div>
                <div className="razor-pay-install-view-content-left-card-key-secret">
                  <div className="razor-pay-install-view-content-left-card-key-secret-label primary-font-regular seller-font-size-regular">
                    Webhook Url
                  </div>
                  <div className="razor-pay-install-view-content-left-card-webhook-url-wrapper primary-font-regular seller-font-size-small">
                    {link}
                    <div className="webhook-link-copy-btn" onClick={handleCopy}>
                      {copied ? 'Copied!' : 'Copy Link'}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <ZoInputText
                  name="key id"
                  title="Key ID"
                  placeholder="Enter Id"
                  onBlur={() => {}}
                  required
                  inputFieldProps={{
                    placeholder: 'Enter Id',
                    value: keyId,
                    onChange: (e) => {
                      setKeyId(e.target.value);
                    },
                    required: true,
                  }}
                />
                <ZoInputText
                  name="key secret"
                  title="Key Secret"
                  placeholder="Enter Secret"
                  onBlur={() => {}}
                  required
                  inputFieldProps={{
                    placeholder: 'Enter Secret',
                    value: keySecret,
                    onChange: (e) => {
                      setKeySecret(e.target.value);
                    },
                  }}
                />
              </>
            )}
            <ZoButton
              onClick={() => {
                if (isMaskedView) {
                  setIsMaskedView(false);
                  return;
                }
                updateRazorPayCredentials({
                  sellerWorkspaceId: workspaceId,
                  config: {
                    key_id: keyId,
                    key_secret: keySecret,
                  },
                })
                  .unwrap()
                  .then(() => {
                    onSuccess();
                  })
                  .catch((e) => {
                    if (e.originalStatus === 201) {
                      onSuccess();
                    } else {
                      triggerToastMessage({
                        message: 'Something went wrong',
                        type: 'error',
                      });
                    }
                  });
              }}
              isLoading={updateRazorPayCredentialsResponse.isLoading}
              label={isMaskedView ? 'Edit' : 'Save'}
              style={{ width: 'max-content' }}
              variant={isMaskedView ? 'secondary' : 'primary'}
            />
          </div>
        </div>
        <div className="razor-pay-install-view-content-right">
          <div className="razor-pay-install-view-content-right-header primary-font-semibold seller-font-size-regular">
            Where to find API Key's
          </div>
          <ul className="primary-font-regular">
            <li className="primary-font-regular">
              Log in to your Dashboard with the appropriate credentials.
            </li>
            <li className="primary-font-regular">
              Navigate to{' '}
              <span className="primary-font-semibold">
                Account & Settings → API Keys (under Website and app settings) →
                Generate Key
              </span>{' '}
              to generate key.
            </li>
            <li className="primary-font-regular">
              The <span className="primary-font-semibold">Key ID</span> and{' '}
              <span className="primary-font-semibold">Key Secret</span> will
              appear on a popup page.
            </li>
          </ul>
          <a
            className="primary-font-semibold seller-font-size-regular razor-pay-install-view-content-right-link"
            href="https://razorpay.com/docs/payments/dashboard/account-settings/api-keys/?preferred-country=IN"
            target="_blank"
            rel="noreferrer"
          >
            Resources
          </a>
        </div>
      </div>
    </div>
  );
};
