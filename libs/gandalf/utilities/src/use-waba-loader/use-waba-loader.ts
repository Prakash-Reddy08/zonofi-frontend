import { useState, useEffect } from 'react';
import {
  EmbeddedSignupCallbackRequest,
  getWorkspaceId,
  useAppSelector,
  useEmbeddedSignupCallbackMutation,
} from '@zonofi/seller-rtk-store';
import { WABA_SETUP_ROUTES } from '../navigation';
import { useNavigate } from 'react-router-dom';

export const useWabaLoader = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [esLinkId, setEsLinkId] = useState<string>('');
  const [embeddedSignupCallback, embeddedSignupCallbackResponse] =
    useEmbeddedSignupCallbackMutation();
  const navigate = useNavigate();
  useEffect(() => {
    window.addEventListener('message', (event) => {
      if (
        event.origin !== 'https://www.facebook.com' &&
        event.origin !== 'https://web.facebook.com'
      )
        return;
      try {
        console.log('event.data: ', event); // remove after testing
        const data = JSON.parse(event.data);
        console.log('message event: ', data); // remove after testing

        if (data.event === 'FINISH') {
          setIsSuccess(true);
          navigate(WABA_SETUP_ROUTES.WABA_SUCCESS.path);
        }
        if (data.type === 'WA_EMBEDDED_SIGNUP') {
          console.log('message event: ', data); // remove after testing
          const payload: EmbeddedSignupCallbackRequest = {
            sellerWorkspaceId: sellerWorkspaceId,
            event: data.event,
            esLinkID: esLinkId,
            data: {
              phone_number_id: '',
              waba_id: '',
            },
          };
          if (data.event === 'START') {
            payload.data = {
              started: true,
              phone_number_id: '',
              waba_id: '',
            };
          } else if (data.event === 'CANCEL') {
            payload.data = {
              current_step: data.data.current_step,
              phone_number_id: '',
              waba_id: '',
            };
            navigate(WABA_SETUP_ROUTES.WABA_SUCCESS.path);
          } else if (data.event === 'ERROR') {
            payload.data = {
              error_message: data.data.error_message,
              phone_number_id: '',
              waba_id: '',
            };
            navigate(WABA_SETUP_ROUTES.WABA_SUCCESS.path);
          } else if (
            data.event === 'FINISH' ||
            data.event === 'FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING'
          ) {
            if (data.data) {
              payload.data = {
                phone_number_id: data.data?.phone_number_id ?? '',
                waba_id: data.data?.waba_id ?? '',
              };
              navigate(WABA_SETUP_ROUTES.WABA_SUCCESS.path);
            }
            navigate(WABA_SETUP_ROUTES.WABA_SUCCESS.path);
          }
          // your code goes here
          embeddedSignupCallback(payload);
        }
      } catch {
        console.log('message event: ', event.data); // remove after testing
        // your code goes here
      }
    });

    return () => {
      // Clean up the event listener on component unmount
      window.removeEventListener('message', () => {});
    };
  }, []);
  return {
    isLoading: true,
  };
};
