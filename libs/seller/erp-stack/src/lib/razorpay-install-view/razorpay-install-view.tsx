import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import './razorpay-install-view.scss';
import {
  getWorkspaceId,
  useAppSelector,
  useUpdateRazorPayCredentialsMutation,
} from '@zonofi/seller-rtk-store';
export const RazorPayInstallView: React.FC = () => {
  const [keyId, setKeyId] = React.useState('');
  const [keySecret, setKeySecret] = React.useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [updateRazorPayCredentials, updateRazorPayCredentialsResponse] =
    useUpdateRazorPayCredentialsMutation();
  return (
    <div className="razor-pay-install-view">
      <div className="razor-pay-install-view-header primary-font-semibold seller-font-size-medium">
        Please provide your API keys for successful integration
      </div>
      <div className="razor-pay-install-view-content">
        <div className="razor-pay-install-view-content-left">
          <div className="razor-pay-install-view-content-left-card">
            <div className="razor-pay-install-view-content-left-card-header primary-font-semibold seller-font-size-regular">
              Enter your API key's here
            </div>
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
            <ZoButton
              onClick={() => {
                updateRazorPayCredentials({
                  sellerWorkspaceId: workspaceId,
                  config: {
                    key_id: keyId,
                    key_secret: keySecret,
                  },
                });
              }}
              isLoading={updateRazorPayCredentialsResponse.isLoading}
              label={'Save'}
              style={{ width: 'max-content' }}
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
