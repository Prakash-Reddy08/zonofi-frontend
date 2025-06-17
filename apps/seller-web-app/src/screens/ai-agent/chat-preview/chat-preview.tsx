import { getConfigValue } from '@zonofi/common';
import {
  getToken,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ZoSelect } from '@zonofi/zo-components';
import { isEmpty } from 'lodash';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ImpersonateCustomerDropdown,
  ImpersonatedCustomer,
  TestCustomer,
} from './impersonate-customer-dropdown';

export const ChatPreview: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedCustomer, setSelectedCustomer] =
    useState<ImpersonatedCustomer>(TestCustomer);
  const token = useAppSelector(getToken);
  const baseUrl = getConfigValue('CHAT_PLAYGROUND');
  const src = useMemo(() => {
    let url = `${baseUrl}?workspaceId=${workspaceId}&token=${token}`;
    if (selectedCustomer.id !== TestCustomer.id) {
      url = `${url}&customerId=${selectedCustomer.id}`;
    }
    return url;
  }, [workspaceId, token, selectedCustomer.id]);

  const sendDataToStreamlit = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        {
          type: 'sellerData',
          payload: {
            workspaceId: workspaceId,
            token: token,
          },
        },
        src
      );
    }
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from your trusted iframe origin
      const allowedOrigins = [baseUrl];
      if (!allowedOrigins.includes(event.origin)) return;

      const { type, data, source, origin } = event.data || {};

      console.log('source: ', event);
      console.log('test: type: ', type);

      if (origin === baseUrl) {
        console.log('test: origin: ');
        console.log('📨 Message received from Streamlit iframe:', {
          type,
          data,
        });

        // Now handle the message types
        if (type === 'some-event') {
          // e.g., handle a specific event from Streamlit
          console.log('Handling some-event with data:', data);
        }
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  useEffect(() => {
    sendDataToStreamlit();
  }, []);

  return (
    <div className="container chat-preview">
      <div className="preview-header">
        <span className="preview-header-heading primary-font-semibold seller-font-size-sub-heading">
          Preview
        </span>
        <div className="preview-header-impersonate seller-font-size-regular primary-font-regular">
          <span>Impersonating: </span>
          <ImpersonateCustomerDropdown
            selectedCustomer={selectedCustomer}
            setSelectedCustomer={setSelectedCustomer}
          />
        </div>
      </div>
      <iframe
        src={src}
        ref={iframeRef}
        title="Streamlit App"
        width="100%"
        height="100%"
        allowFullScreen
        className="chat-iframe"
      />
    </div>
  );
};
