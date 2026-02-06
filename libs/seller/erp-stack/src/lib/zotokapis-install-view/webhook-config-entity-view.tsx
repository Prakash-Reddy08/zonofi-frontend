import {
  getWorkspaceId,
  GetZoApiWebhookConfigResponse,
  useAppSelector,
  useUpdateZoApiWebhookConfigMutation,
} from '@zonofi/seller-rtk-store';
import { useState, useEffect } from 'react';
import './webhook-config-entity-view.scss';
import { ZoInputText, ZoSelect } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface WebhookConfigEntityParas {
  selectedEntity: string;
  selectedEntityData: GetZoApiWebhookConfigResponse;
  clientId: string;
  clientSecret: string;
}

interface KeyValuePair {
  key: string;
  value: string;
}

export const WebhookConfigEntityView = ({
  selectedEntity,
  selectedEntityData,
  clientId,
  clientSecret,
}: WebhookConfigEntityParas) => {
  const [selectedModule, setSelectedModule] = useState('');
  const [httpMethod, setHttpMethod] = useState('Post');
  const [jsonBody, setJsonBody] = useState(`{
  "salesorder": {
    "id": "...",
    "orderDate": "...",
    "...": "..."
  }
}`);
  const [url, setUrl] = useState('');
  const [parameters, setParameters] = useState<KeyValuePair[]>([
    { key: '', value: '' },
  ]);
  const [headers, setHeaders] = useState<KeyValuePair[]>([
    { key: '', value: '' },
  ]);

  const workspaceId = useAppSelector(getWorkspaceId);

  const moduleOptions = [
    { label: 'Order', value: 'Order' },
    { label: 'Customer', value: 'Customer' },
    { label: 'Product', value: 'Product' },
    { label: 'Payment', value: 'Payment' },
  ];

  useEffect(() => {
    if (selectedEntityData && selectedEntityData.length > 0) {
      const config = selectedEntityData[0];
      setSelectedModule(config.entity || '');
      setUrl(config.webhookUrl || '');

      // Convert headers object to array
      const headersArray = Object.entries(config.headers || {}).map(
        ([key, value]) => ({ key, value })
      );
      setHeaders(
        headersArray.length > 0 ? headersArray : [{ key: '', value: '' }]
      );

      // Convert parameters object to array
      const parametersArray = Object.entries(config.parameters || {}).map(
        ([key, value]) => ({ key, value })
      );
      setParameters(
        parametersArray.length > 0 ? parametersArray : [{ key: '', value: '' }]
      );
    }
  }, [selectedEntityData]);

  useEffect(() => {
    if (selectedEntity) {
      setSelectedModule(selectedEntity);
    }
  }, [selectedEntity]);

  const generateUrlPreview = () => {
    if (!url) return 'URL preview appears here';

    let previewUrl = url;
    const validParams = parameters.filter((p) => p.key && p.value);

    if (validParams.length > 0) {
      const queryString = validParams
        .map(
          (p) => `${encodeURIComponent(p.key)}=${encodeURIComponent(p.value)}`
        )
        .join('&');
      previewUrl = `${url}?${queryString}`;
    }

    return previewUrl;
  };

  const handleAddParameter = () => {
    setParameters([...parameters, { key: '', value: '' }]);
  };

  const handleRemoveParameter = (index: number) => {
    const newParameters = parameters.filter((_, i) => i !== index);
    setParameters(
      newParameters.length > 0 ? newParameters : [{ key: '', value: '' }]
    );
  };

  const handleParameterChange = (
    index: number,
    field: 'key' | 'value',
    value: string
  ) => {
    const newParameters = [...parameters];
    newParameters[index][field] = value;
    setParameters(newParameters);
  };

  const handleAddHeader = () => {
    setHeaders([...headers, { key: '', value: '' }]);
  };

  const handleRemoveHeader = (index: number) => {
    const newHeaders = headers.filter((_, i) => i !== index);
    setHeaders(newHeaders.length > 0 ? newHeaders : [{ key: '', value: '' }]);
  };

  const handleHeaderChange = (
    index: number,
    field: 'key' | 'value',
    value: string
  ) => {
    const newHeaders = [...headers];
    newHeaders[index][field] = value;
    setHeaders(newHeaders);
  };

  return (
    <div className="webhook-config-entity-view primary-font-regular">
      {/* Module Section */}
      <div className="config-section">
        <h3 className="section-title primary-font-semibold">Module</h3>
        <ZoSelect
          options={moduleOptions}
          value={selectedModule}
          onSelectValue={(val) => setSelectedModule(val)}
          placeholder="Select Module"
          singleSelect={true}
        />
      </div>

      {/* URL Section */}
      <div className="config-section">
        <h3 className="section-title primary-font-semibold">URL</h3>
        <div className="url-input-container">
          <ZoInputText
            name="webhookUrl"
            value={url}
            onBlur={(val) => setUrl(val)}
            placeholder="Enter"
            customZoInputContainerStyle={{ flex: 1 }}
          />
        </div>

        {/* Parameters Section */}
        <div className="parameters-section">
          <h4 className="subsection-title primary-font-semibold">Parameters</h4>
          <div className="key-value-section">
            <div className="key-value-header">
              <span className="header-label">Key</span>
              <span className="header-label">Value</span>
            </div>

            {parameters.map((param, index) => (
              <div key={index} className="key-value-row">
                <ZoInputText
                  name={`param-key-${index}`}
                  value={param.key}
                  onBlur={(val) => handleParameterChange(index, 'key', val)}
                  placeholder="Enter"
                  customZoInputContainerStyle={{ flex: 1 }}
                />
                <ZoInputText
                  name={`param-value-${index}`}
                  value={param.value}
                  onBlur={(val) => handleParameterChange(index, 'value', val)}
                  placeholder="Enter"
                  customZoInputContainerStyle={{ flex: 1 }}
                />
                <button
                  className="delete-btn"
                  onClick={() => handleRemoveParameter(index)}
                  aria-label="Delete parameter"
                >
                  <img src={SHARED_SVGS.TrashIcon} alt="Delete" />
                </button>
              </div>
            ))}

            <div className="url-preview">{generateUrlPreview()}</div>
          </div>

          <button className="add-btn" onClick={handleAddParameter}>
            <img src={SHARED_SVGS.Plus} alt="Plus" />
            Add Parameter
          </button>
        </div>
      </div>

      {/* Headers Section */}
      <div className="config-section">
        <h3 className="section-title primary-font-semibold">Headers</h3>
        <div className="key-value-section">
          <div className="key-value-header">
            <span className="header-label">Key</span>
            <span className="header-label">Value</span>
          </div>

          {headers.map((header, index) => (
            <div key={index} className="key-value-row">
              <ZoInputText
                name={`header-key-${index}`}
                value={header.key}
                onBlur={(val) => handleHeaderChange(index, 'key', val)}
                placeholder="Enter"
                customZoInputContainerStyle={{ flex: 1 }}
              />
              <ZoInputText
                name={`header-value-${index}`}
                value={header.value}
                onBlur={(val) => handleHeaderChange(index, 'value', val)}
                placeholder="Enter"
                customZoInputContainerStyle={{ flex: 1 }}
              />
              <button
                className="delete-btn"
                onClick={() => handleRemoveHeader(index)}
                aria-label="Delete header"
              >
                <img src={SHARED_SVGS.TrashIcon} alt="Delete" />
              </button>
            </div>
          ))}
        </div>

        <button className="add-btn" onClick={handleAddHeader}>
          <img src={SHARED_SVGS.Plus} alt="Plus" />
          Add New Header
        </button>
      </div>

      {/* Secured Web Hook Section */}
      <div className="config-section">
        <div className="webhook-details-div">
          <span className="webhook-heading">Workspace</span>
          <div className="webhook-content-wrapper">
            <span className="webhook-content">{workspaceId}</span>
            <button
              className="copy-btn"
              onClick={() => {
                navigator.clipboard.writeText(workspaceId);
              }}
              aria-label="Copy workspace"
            >
              <img src={SHARED_SVGS.Copy} alt="Copy" />
            </button>
          </div>
        </div>

        <div className="webhook-details-div">
          <span className="webhook-heading">Client ID</span>
          <div className="webhook-content-wrapper">
            <span className="webhook-content">{clientId}</span>
            <button
              className="copy-btn"
              onClick={() => {
                navigator.clipboard.writeText(clientId);
              }}
              aria-label="Copy client ID"
            >
              <img src={SHARED_SVGS.Copy} alt="Copy" />
            </button>
          </div>
        </div>

        <div className="webhook-details-div">
          <span className="webhook-heading">Client Secret</span>
          <div className="webhook-content-wrapper">
            <span className="webhook-content">{clientSecret}</span>
            <button
              className="copy-btn"
              onClick={() => {
                navigator.clipboard.writeText(clientSecret);
              }}
              aria-label="Copy client secret"
            >
              <img src={SHARED_SVGS.Copy} alt="Copy" />
            </button>
          </div>
        </div>
      </div>

      {/* Body Section */}
      <div className="config-section">
        <h3 className="section-title primary-font-semibold">Body</h3>

        <div className="body-header">
          <div className="body-header-item">
            <span className="body-label">Content Type</span>
            <span className="body-value">Application/json/charset,UTF8</span>
          </div>
          <div className="body-header-item">
            <span className="body-label">X zoho webhook Signature</span>
            <span className="body-value">
              Generated Hash Value
              <button
                className="info-btn"
                aria-label="Information"
                title="This is a generated hash value for webhook signature verification"
              >
                <img src={SHARED_SVGS.InfoIcon} alt="Info" />
              </button>
            </span>
          </div>
        </div>

        <div className="json-editor-container">
          <textarea
            className="json-editor primary-font-regular"
            value={jsonBody}
            onChange={(e) => setJsonBody(e.target.value)}
            placeholder='{\n  "salesorder": {\n    "id": "...",\n    "orderDate": "...",\n    "...": "..."\n  }\n}'
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
};
