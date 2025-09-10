// Wait for DOM to be ready
function createIframe() {
  console.log('createIframe function called');

  // Create an iframe element
  const iframe = document.createElement('iframe');
  console.log('Iframe created:', iframe);

  // Set the source (use full URL with https://)
  iframe.src = 'https://chat-app.d3g7i7uwtr4d4f.amplifyapp.com/';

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

  // Append to the body
  document.body.appendChild(iframe);
}

// Check if DOM is already loaded
if (document.readyState === 'loading') {
  // DOM is still loading, wait for it
  document.addEventListener('DOMContentLoaded', createIframe);
} else {
  // DOM is already loaded
  createIframe();
}
