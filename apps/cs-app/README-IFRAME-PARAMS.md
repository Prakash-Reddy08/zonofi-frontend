# CS App - Iframe Parameters Guide

This guide explains how to pass and retrieve parameters when the CS App is embedded as an iframe.

## Methods to Pass Parameters

### 1. URL Query Parameters

Pass parameters directly in the iframe src URL:

```html
<iframe
  src="https://your-domain.com/cs-app?customerId=123&workspaceId=456&theme=dark"
></iframe>
```

### 2. URL Hash Parameters

Pass parameters in the URL hash (useful to avoid server-side processing):

```html
<iframe
  src="https://your-domain.com/cs-app#customerId=123&workspaceId=456&theme=dark"
></iframe>
```

### 3. PostMessage API (Recommended)

Send parameters dynamically using the postMessage API:

**Parent Window:**

```javascript
// Wait for iframe to be ready
window.addEventListener('message', function (event) {
  if (event.data.type === 'IFRAME_READY') {
    // Send parameters to iframe
    iframe.contentWindow.postMessage(
      {
        type: 'INIT_PARAMS',
        params: {
          customerId: '123',
          workspaceId: '456',
          theme: 'dark',
        },
      },
      '*'
    );
  }
});
```

## Using Parameters in CS App

The CS App uses the `useIframeParams` hook to retrieve parameters:

```typescript
import { useIframeParams } from '../hooks/useIframeParams';

const MyComponent = () => {
  const { getParam, getAllParams, isInIframe, sendMessageToParent } =
    useIframeParams();

  // Get specific parameter
  const customerId = getParam('customerId');
  const workspaceId = getParam('workspaceId');
  const theme = getParam('theme');

  // Get all parameters
  const allParams = getAllParams();

  // Check if running in iframe
  if (isInIframe) {
    console.log('Running inside iframe');
  }

  // Send message back to parent
  const handleAction = () => {
    sendMessageToParent({
      type: 'USER_ACTION',
      action: 'customer_selected',
      customerId: customerId,
    });
  };

  return (
    <div>
      <p>Customer ID: {customerId}</p>
      <p>Workspace ID: {workspaceId}</p>
      <p>Theme: {theme}</p>
    </div>
  );
};
```

## Parameter Priority

Parameters are resolved in the following priority order (highest to lowest):

1. **Parent Messages** (postMessage API)
2. **URL Query Parameters** (?param=value)
3. **URL Hash Parameters** (#param=value)

## Available Hook Methods

### `useIframeParams()` returns:

- `urlParams`: Object containing URL query parameters
- `hashParams`: Object containing URL hash parameters
- `parentParams`: Object containing parameters from parent messages
- `isInIframe`: Boolean indicating if running inside iframe
- `getParam(key)`: Function to get parameter by key (checks all sources)
- `getAllParams()`: Function to get all parameters merged
- `sendMessageToParent(message)`: Function to send message to parent window

## Message Types

### From Parent to Iframe:

- `INIT_PARAMS`: Initial parameters when iframe loads
- `UPDATE_PARAMS`: Update parameters dynamically
- `CUSTOM_ACTION`: Custom actions/commands

### From Iframe to Parent:

- `IFRAME_READY`: Iframe has loaded and is ready
- `USER_ACTION`: User performed an action
- `DATA_UPDATE`: Data has been updated in iframe

## Security Considerations

1. **Origin Verification**: Always verify message origins in production:

```javascript
if (event.origin !== 'https://trusted-domain.com') return;
```

2. **Parameter Validation**: Validate all parameters before use:

```javascript
const customerId = getParam('customerId');
if (!customerId || typeof customerId !== 'string') {
  console.error('Invalid customerId parameter');
  return;
}
```

## Example Implementation

See `apps/cs-app/src/examples/parent-iframe-example.html` for a complete working example of how to embed the CS App as an iframe and pass parameters.

## Testing

To test iframe parameters locally:

1. Start the CS App: `nx serve cs-app`
2. Open the example HTML file in a browser
3. Try different parameter passing methods
4. Check browser console for parameter logs

## Common Use Cases

- **Customer Context**: Pass customer ID to load specific customer data
- **Workspace Context**: Pass workspace ID for multi-tenant applications
- **UI Theming**: Pass theme preferences (light/dark mode)
- **Authentication**: Pass tokens or session information
- **Feature Flags**: Pass configuration flags to enable/disable features
- **Language/Locale**: Pass language preferences for internationalization
