/* eslint-disable max-lines */
/**
 * Chat Widget Launcher Script
 *
 * Environment Variables:
 * - NX_BOT_SETTINGS_CDN_URL: CloudFront CDN URL for fetching bot config files
 *   QA: https://d3tuosqbpd8tx8.cloudfront.net
 *   PROD: https://dr1ghpddozga2.cloudfront.net
 */
const defaultConfig = {
  branding: {
    primaryColor: '#589981',
    homeScreenLogo:
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    launcherLogo:
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  },
  botName: {
    isEnabled: false,
    name: 'Chat Bot',
  },
  launcher: {
    position: 'right',
    sideSpacing: 20,
    bottomSpacing: 20,
  },
};

interface ScriptParameters {
  workspaceId?: string;
  port?: string;
  env?: string;
  customerId?: string;
  [key: string]: string | undefined;
}

const notificationSoundUrl =
  'https://notificationsounds.com/storage/sounds/file-sounds-1150-pristine.mp3';

function buildConfigUrl(workspaceId: string, IS_QA: boolean) {
  const BOT_SETTINGS_CDN_URL = IS_QA
    ? 'https://d3tuosqbpd8tx8.cloudfront.net'
    : 'https://dr1ghpddozga2.cloudfront.net';
  return `${BOT_SETTINGS_CDN_URL}/${workspaceId}/chat-widget/settings.json`;
}

async function initChatWidget() {
  try {
    // Get parameters from script URL first
    const scriptParams = getScriptParameters();
    console.log(
      'initChatWidget',
      scriptParams,
      'workspaceId',
      scriptParams?.workspaceId
    );
    const workspaceId = scriptParams?.workspaceId ?? '';
    const IS_QA = scriptParams?.env === 'qa';

    // Build config URL based on workspaceId
    const configUrl = buildConfigUrl(workspaceId, IS_QA);
    console.log('Using config URL:', configUrl);

    const response = await fetch(configUrl, { cache: 'no-store' });
    let remoteConfig = {};

    if (response.ok) {
      remoteConfig = await response.json();
      console.log('Fetched remote config:', remoteConfig);
    } else {
      console.warn('Failed to fetch remote config, using defaultConfig');
    }

    const finalConfig = { ...defaultConfig, ...remoteConfig };
    preloadSound();

    // Pass both scriptParams and finalConfig to createChatWidget
    createChatWidget(finalConfig, scriptParams);
  } catch (err) {
    console.error('Error fetching config:', err);
    // Fallback to default config with script params
    const scriptParams = getScriptParameters();
    createChatWidget(defaultConfig, scriptParams);
  }
}

function getScriptParameters(): ScriptParameters {
  const currentScript = document.getElementById(
    'zotok-chat-widget-launcher'
  ) as HTMLScriptElement;

  if (currentScript && currentScript.src) {
    console.log('Current script src:', currentScript.src);
    const url = new URL(currentScript.src);
    const params: ScriptParameters = {};

    // Extract all query parameters
    url.searchParams.forEach((value, key) => {
      params[key] = value;
    });

    console.log('Script parameters:', params);
    return params;
  }

  return {};
}

// Build iframe URL with parameters
function buildIframeUrl(baseUrl, params) {
  const url = new URL(baseUrl);

  console.log(
    'baseUrl',
    baseUrl,
    'params ===========================>',
    params
  );

  // Add parameters as query string
  Object.keys(params).forEach((key) => {
    // Handle objects by JSON stringifying them
    const value =
      typeof params[key] === 'object'
        ? JSON.stringify(params[key])
        : params[key];
    url.searchParams.set(key, value);
  });

  console.log('Built iframe URL:', url.toString());
  return url.toString();
}

let audio;

function preloadSound() {
  audio = new Audio(notificationSoundUrl);
  audio.volume = 0; // muted initially
  audio.play().catch((error) => {
    console.warn('Could not play notification sound:', error);
  });
}

function playNotificationSound() {
  if (audio) {
    audio.volume = 0.5; // unmute
    audio.currentTime = 0;
    audio.play();
  }
}

// Create the chat widget wrapper and button
function createChatWidget(finalConfig, scriptParams) {
  // Create wrapper container
  const wrapper = document.createElement('div');
  const IS_QA = scriptParams?.env === 'qa';
  wrapper.id = 'chat-widget-wrapper';
  wrapper.style.cssText = `
    position: fixed;
    bottom: ${finalConfig?.launcher?.bottomSpacing}px;
    ${finalConfig?.launcher?.position}: ${finalConfig?.launcher?.sideSpacing}px;
    z-index: 2147483000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;

  // Create toggle button
  const chatIconBase64 = finalConfig?.branding?.launcherLogo;
  const toggleButton = document.createElement('button');
  toggleButton.id = 'chat-toggle-btn';
  toggleButton.innerHTML = `
    <img id="chat-icon" src="${chatIconBase64}" width="100%" height="100%" style="display: block;border-radius:100%" alt="Chat Icon" />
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

  // Set the source with parameters including the fetched config
  const baseUrl = `https://${
    IS_QA ? 'chat-app' : 'chat-app-main'
  }.d3g7i7uwtr4d4f.amplifyapp.com/`;
  // const baseUrl = 'http://localhost:4209/'; // For local development

  // Combine script params with config
  const iframeParams = {
    ...scriptParams,
    // config: finalConfig, // Pass the entire config object
  };

  iframe.src = buildIframeUrl(baseUrl, iframeParams);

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
    ${finalConfig?.launcher?.position}: 0;
    transform: scale(0);
    opacity: 0;
    visibility: hidden;
    transform-origin: ${finalConfig?.launcher?.position} bottom;
    background: white;
  `;

  const welcomeBubble = document.createElement('div');
  welcomeBubble.id = 'welcome-bubble';
  welcomeBubble.innerHTML = `
  <div style="position: relative;">
    <button id="close-welcome" 
      style="position:absolute;right:-20px;border:none;cursor:pointer;font-size:16px;box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);width:25px;height:25px;display:flex;align-items:center;justify-content:center;border-radius:50%;top:-25px;background:#fff;">
      ✕
    </button>
    <p style="margin:0; font-size:14px; color:#333;">
      ${finalConfig?.launchMessage?.content || 'Hi, How can I help you today?'}
    </p>
  </div>
`;

  welcomeBubble.style.cssText = `
  position: absolute;
  bottom: 70px;
  ${finalConfig?.launcher?.position}: 0;
  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 280px;
  opacity: ${finalConfig?.launchMessage?.enabled ? '1' : '0'};
    visibility: ${finalConfig?.launchMessage?.enabled ? 'visible' : 'hidden'};
    transform: ${
      finalConfig?.launchMessage?.enabled
        ? 'scale(1) translateY(0)'
        : 'scale(0.8) translateY(10px)'
    };
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform-origin: ${finalConfig?.launcher?.position} bottom;
  z-index: 9999;
`;

  if (finalConfig?.launchMessage?.enabled) {
    playNotificationSound();
  }

  // Track widget state
  let isOpen = false;
  let welcomeBubbleVisible = finalConfig?.launchMessage?.enabled;

  // Function to hide welcome bubble
  function hideWelcomeBubble() {
    welcomeBubble.style.opacity = '0';
    welcomeBubble.style.visibility = 'hidden';
    welcomeBubble.style.transform = 'scale(0.8) translateY(10px)';
    welcomeBubbleVisible = false;
  }

  // Close welcome bubble button
  const closeWelcomeBtn = welcomeBubble.querySelector('#close-welcome');
  closeWelcomeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    hideWelcomeBubble();
  });

  // Toggle function
  function toggleWidget() {
    const chatIcon = document.getElementById('chat-icon');
    const closeIcon = document.getElementById('close-icon');

    if (welcomeBubbleVisible) {
      hideWelcomeBubble();
    }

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
      // playNotificationSound();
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
        params: {
          ...scriptParams,
          config: finalConfig,
        },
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
  wrapper.appendChild(welcomeBubble);
  wrapper.appendChild(toggleButton);

  // Reset body styles (if needed)
  document.body.style.margin = document.body.style.margin || '0';
  document.body.style.padding = document.body.style.padding || '0';

  // Append wrapper to body
  document.body.appendChild(wrapper);
}

// Check if DOM is already loaded
if (document.readyState === 'loading') {
  // DOM is still loading, wait for it
  document.addEventListener('DOMContentLoaded', initChatWidget);
} else {
  // DOM is already loaded
  initChatWidget();
}
