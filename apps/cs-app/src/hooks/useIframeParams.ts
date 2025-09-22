import { useEffect, useState } from 'react';

export interface IframeParams {
  [key: string]: string | undefined;
}

export interface ParentMessage {
  type: string;
  params?: IframeParams;
  [key: string]: unknown;
}

export function useIframeParams() {
  const [urlParams, setUrlParams] = useState<IframeParams>({});
  const [hashParams, setHashParams] = useState<IframeParams>({});
  const [parentParams, setParentParams] = useState<IframeParams>({});
  const [isInIframe, setIsInIframe] = useState(false);

  useEffect(() => {
    // Check if we're in an iframe
    setIsInIframe(window.parent !== window);

    // Get URL parameters
    const searchParams = new URLSearchParams(window.location.search);
    const hashSearchParams = new URLSearchParams(
      window.location.hash.substring(1)
    );

    setUrlParams(Object.fromEntries(searchParams.entries()));
    setHashParams(Object.fromEntries(hashSearchParams.entries()));

    // Listen for messages from parent window
    const handleMessage = (event: MessageEvent<ParentMessage>) => {
      console.log('Received message from parent:', event.data);

      // Handle different message types
      switch (event.data.type) {
        case 'INIT_PARAMS':
        case 'UPDATE_PARAMS':
          if (event.data.params) {
            setParentParams(event.data.params);
          }
          break;
        default:
          // Handle other message types as needed
          break;
      }
    };

    window.addEventListener('message', handleMessage);

    // Send ready message to parent if in iframe
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'IFRAME_READY' }, '*');
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  // Send message to parent
  const sendMessageToParent = (message: Record<string, unknown>) => {
    if (window.parent !== window) {
      window.parent.postMessage(message, '*');
    }
  };

  // Get parameter by key (checks all sources in priority order)
  const getParam = (key: string): string | undefined => {
    return parentParams[key] || urlParams[key] || hashParams[key];
  };

  // Get all parameters merged
  const getAllParams = (): IframeParams => {
    return {
      ...hashParams,
      ...urlParams,
      ...parentParams, // Parent params have highest priority
    };
  };

  return {
    urlParams,
    hashParams,
    parentParams,
    isInIframe,
    getParam,
    getAllParams,
    sendMessageToParent,
  };
}
