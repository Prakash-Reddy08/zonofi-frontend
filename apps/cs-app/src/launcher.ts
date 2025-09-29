const defaultConfigUrl = `https://d3tuosqbpd8tx8.cloudfront.net/de0a1dc6-6593-4a1d-8604-7603ff733690/chat-widget/settings.json`;

const defaultConfig = {
  branding: {
    primaryColor: '#589981',
    homeScreenLogo:
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    launcherLogo:
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    headerBackground: '#F5F1EB',
  },
  welcomeMessage: 'Hi, How can I help you today?',
  launcher: {
    position: 'right',
    sideSpacing: 20,
    bottomSpacing: 20,
  },
};

async function initChatWidget() {
  try {
    const response = await fetch(defaultConfigUrl, { cache: 'no-store' });
    let remoteConfig = {};

    if (response.ok) {
      remoteConfig = await response.json();
      console.log('Fetched remote config:', remoteConfig);
    } else {
      console.warn('Failed to fetch remote config, using defaultConfig');
    }

    const finalConfig = { ...defaultConfig, ...remoteConfig };

    createChatWidget(finalConfig);
  } catch (err) {
    console.error('Error fetching config:', err);
    createChatWidget(defaultConfig);
  }
}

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

    const combinedParams = { ...params, config: defaultConfig };
    console.log('Combined script parameters:', combinedParams);
    return combinedParams;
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

// Create the chat widget wrapper and button
function createChatWidget(finalConfig) {
  console.log('createChatWidget function called');

  // Extract parameters from script URL
  const scriptParams = getScriptParameters();

  // Create wrapper container
  const wrapper = document.createElement('div');
  wrapper.id = 'chat-widget-wrapper';
  wrapper.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 2147483000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;

  // Create toggle button
  const toggleButton = document.createElement('button');
  toggleButton.id = 'chat-toggle-btn';
  toggleButton.innerHTML = `
    <svg id="chat-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 13.54 2.38 14.99 3.06 16.26L2 22L7.74 20.94C9.01 21.62 10.46 22 12 22C17.52 22 22 17.52 22 12S17.52 2 12 2ZM12 20C10.74 20 9.54 19.68 8.5 19.1L7.26 19.74L8.24 18.76C7.46 17.87 7 16.74 7 15.5C7 12.46 9.46 10 12.5 10S18 12.46 18 15.5S15.54 21 12.5 21H12V20Z" fill="#589981"/>
    </svg>
    <svg id="close-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="display: none;">
      <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" fill="#589981"/>
    </svg>
  `;

  toggleButton.style.cssText = `
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: #ffffff;
    border: none;
    cursor: pointer;
    color: white;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    position: relative;
  `;

  // Add hover effect
  toggleButton.addEventListener('mouseenter', () => {
    toggleButton.style.transform = 'scale(1.1)';
    toggleButton.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.25)';
  });

  toggleButton.addEventListener('mouseleave', () => {
    toggleButton.style.transform = 'scale(1)';
    toggleButton.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
  });

  // Create iframe element
  const iframe = document.createElement('iframe');
  console.log('Iframe created:', iframe);

  // Set the source with parameters
  const baseUrl = 'https://chat-app.d3g7i7uwtr4d4f.amplifyapp.com/';
  // const baseUrl = 'http://localhost:4209/';
  iframe.src = buildIframeUrl(baseUrl, {
    ...scriptParams,
    config: encodeURIComponent(JSON.stringify(defaultConfig)),
  });

  // Style the iframe (initially hidden)
  iframe.style.cssText = `
    border: none;
    height: min(704px, 100vh - 104px);
    min-height: 80px;
    width: 400px;
    max-height: 704px;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: rgba(9, 14, 21, 0.16) 0px 5px 40px 0px;
    transition: all 300ms cubic-bezier(0, 1.2, 1, 1);
    pointer-events: all;
    position: absolute;
    bottom: 70px;
    right: 0;
    transform: scale(0);
    opacity: 0;
    visibility: hidden;
    transform-origin: right bottom;
  `;

  // Track widget state
  let isOpen = false;

  // Toggle function
  function toggleWidget() {
    const chatIcon = document.getElementById('chat-icon');
    const closeIcon = document.getElementById('close-icon');

    if (isOpen) {
      // Close widget
      iframe.style.transform = 'scale(0)';
      iframe.style.opacity = '0';
      iframe.style.visibility = 'hidden';

      // Switch icons
      chatIcon.style.display = 'block';
      closeIcon.style.display = 'none';

      isOpen = false;
      console.log('Chat widget closed');
    } else {
      // Open widget
      iframe.style.transform = 'scale(1)';
      iframe.style.opacity = '1';
      iframe.style.visibility = 'visible';

      // Switch icons
      chatIcon.style.display = 'none';
      closeIcon.style.display = 'block';

      isOpen = true;
      console.log('Chat widget opened');
    }
  }

  // Add click event to toggle button
  toggleButton.addEventListener('click', toggleWidget);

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

  // Fallback: send parameters after iframe loads
  iframe.addEventListener('load', () => {
    console.log('Iframe loaded, sending parameters as fallback...');
    setTimeout(sendParametersToIframe, 100);
  });

  // Append elements to wrapper
  wrapper.appendChild(iframe);
  wrapper.appendChild(toggleButton);

  // Reset body styles (if needed)
  document.body.style.margin = document.body.style.margin || '0';
  document.body.style.padding = document.body.style.padding || '0';

  // Append wrapper to body
  document.body.appendChild(wrapper);

  console.log(
    'Chat widget created successfully with parameters:',
    scriptParams
  );
}

// Check if DOM is already loaded
if (document.readyState === 'loading') {
  // DOM is still loading, wait for it
  document.addEventListener('DOMContentLoaded', initChatWidget);
} else {
  // DOM is already loaded
  initChatWidget();
}
