// Extract parameters from the current script tag
function getScriptParameters() {
  const scripts = document.getElementsByTagName('script');
  const currentScript = scripts[scripts.length - 1]; // Get the current script (this launcher)

  if (currentScript && currentScript.src) {
    const url = new URL(currentScript.src);
    const params = {};

    // Extract all query parameters
    url.searchParams.forEach((value, key) => {
      params[key] = value;
    });

    console.log('Script parameters extracted:', params);
    return params;
  }

  return {};
}

// Build iframe URL with parameters
function buildIframeUrl(baseUrl, params) {
  const url = new URL(baseUrl);

  // Add parameters as query string
  Object.keys(params).forEach((key) => {
    url.searchParams.set(key, params[key]);
  });

  console.log('Built iframe URL:', url.toString());
  return url.toString();
}

// Wait for DOM to be ready
function createIframe() {
  console.log('createIframe function called');

  // Extract parameters from script URL
  const scriptParams = getScriptParameters();

  // Create an iframe element
  const iframe = document.createElement('iframe');
  console.log('Iframe created:', iframe);

  // Set the source with parameters
  const baseUrl = 'https://chat-app.d3g7i7uwtr4d4f.amplifyapp.com/';
  // const baseUrl = 'http://localhost:4209/';
  iframe.src = buildIframeUrl(baseUrl, scriptParams);

  // Reset body styles
  document.body.style.margin = '0';
  document.body.style.padding = '0';
  document.body.style.height = '100vh';
  document.body.style.overflow = 'hidden';

  // Style the iframe
  iframe.style.border = 'none';
  iframe.style.height = '400px';
  iframe.style.zIndex = '2147483000';
  iframe.style.position = 'fixed';
  iframe.style.bottom = '84px';
  iframe.style.right = '20px';
  iframe.style.transformOrigin = 'right bottom';
  iframe.style.visibility = 'visible';
  iframe.style.height = 'min(704px, 100% - 104px)';
  iframe.style.minHeight = '80px';
  iframe.style.width = '400px';
  iframe.style.maxHeight = '704px';
  iframe.style.borderRadius = '16px';
  iframe.style.overflow = 'hidden';
  iframe.style.boxShadow = 'rgba(9, 14, 21, 0.16) 0px 5px 40px 0px';
  iframe.style.opacity = '1';
  iframe.style.transition =
    'width 200ms, height 200ms, max-height 200ms, transform 300ms cubic-bezier(0, 1.2, 1, 1), opacity 83ms ease-out';
  iframe.style.pointerEvents = 'all';

  console.log('Iframe styles applied:', iframe.style.cssText);

  // Set up postMessage communication
  const sendParametersToIframe = () => {
    if (iframe.contentWindow) {
      const message = {
        type: 'INIT_PARAMS',
        params: scriptParams,
        source: 'launcher-script',
      };

      console.log('Sending parameters to iframe:', message);
      iframe.contentWindow.postMessage(message, '*');
    }
  };

  // Listen for iframe ready message
  const handleIframeMessage = (event) => {
    // In production, verify origin: event.origin === 'https://chat-app.d3g7i7uwtr4d4f.amplifyapp.com'
    console.log('Received message from iframe:', event.data);

    if (event.data.type === 'IFRAME_READY') {
      console.log('Iframe is ready, sending parameters...');
      sendParametersToIframe();
    }
  };

  // Add message listener
  window.addEventListener('message', handleIframeMessage);

  // Fallback: send parameters after iframe loads (in case IFRAME_READY message is missed)
  iframe.addEventListener('load', () => {
    console.log('Iframe loaded, sending parameters as fallback...');
    setTimeout(sendParametersToIframe, 100); // Small delay to ensure iframe is ready
  });

  // Append to the body
  document.body.appendChild(iframe);

  console.log('Iframe created successfully with parameters:', scriptParams);
}

// Check if DOM is already loaded
if (document.readyState === 'loading') {
  // DOM is still loading, wait for it
  document.addEventListener('DOMContentLoaded', createIframe);
} else {
  // DOM is already loaded
  createIframe();
}
