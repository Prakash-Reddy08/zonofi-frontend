import React, { useEffect } from 'react';
import { environment } from '../environments/environment';

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

const GTMComponent: React.FC = () => {
  useEffect(() => {
    const gtmId = environment.gtmContainerId;
    
    // Initialize dataLayer
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      'gtm.start': new Date().getTime(),
      event: 'gtm.js'
    });
    
    // Create and append GTM script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
    
    const firstScript = document.getElementsByTagName('script')[0];
    firstScript.parentNode?.insertBefore(script, firstScript);
    
    // Create and append noscript iframe
    const noscript = document.createElement('noscript');
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.googletagmanager.com/ns.html?id=${gtmId}`;
    iframe.height = '0';
    iframe.width = '0';
    iframe.style.display = 'none';
    iframe.style.visibility = 'hidden';
    noscript.appendChild(iframe);
    
    document.body.insertBefore(noscript, document.body.firstChild);
  }, []);

  return null;
};

export default GTMComponent; 