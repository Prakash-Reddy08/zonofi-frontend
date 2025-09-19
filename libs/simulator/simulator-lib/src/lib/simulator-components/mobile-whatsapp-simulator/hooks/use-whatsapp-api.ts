import { v4 as uuidv4 } from 'uuid';
import { useCallback, useEffect, useRef } from 'react';
import { getConfigValue } from '@zonofi/simulator-common/functions/get-config-value/get-config-value';
import { axiosWithAuth } from '../../../common/axios-config';
import axios from 'axios';

interface ApiCallOptions {
  chatId?: string;
  workspaceId?: string;
  isInitCall?: boolean;
}

export const useWhatsAppApi = () => {
  const abortControllerRef = useRef<AbortController | null>(null);

  const buildApiUrl = useCallback(
    (
      localhostPort: string | null,
      workspaceId: string,
      isInitCall: boolean,
      params: URLSearchParams
    ) => {
      const baseUrl = localhostPort
        ? `http://localhost:${localhostPort}`
        : `${getConfigValue('API_ENDPOINT')}${localhostPort ? '' : 'hub'}`;

      const endpoint = isInitCall
        ? `/bot/api/v1/chat/init/${workspaceId}`
        : `/bot/api/v1/chat`;

      const queryParams = params.toString() ? `?${params.toString()}` : '';
      return `${baseUrl}${endpoint}${queryParams}`;
    },
    []
  );

  const buildWhatsAppPayload = useCallback(
    (message: string, msgId: string) => ({
      object: 'whatsapp_business_account',
      entry: [
        {
          id: '518047538061874',
          changes: [
            {
              field: 'messages',
              value: {
                messages: [
                  {
                    id: msgId,
                    type: 'text',
                    text: { body: message },
                  },
                ],
              },
            },
          ],
        },
      ],
    }),
    []
  );

  const sendMessage = useCallback(
    async (
      message: string,
      options: ApiCallOptions,
      localhostPort: string | null
    ) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      abortControllerRef.current = new AbortController();

      const { chatId, workspaceId, isInitCall = false } = options;

      if (!workspaceId) {
        throw new Error('Workspace ID is required');
      }

      const params = new URLSearchParams();
      if (chatId) params.set('chatId', chatId);
      if (workspaceId) params.set('sellerWorkspaceId', workspaceId);

      const url = buildApiUrl(localhostPort, workspaceId, isInitCall, params);

      const payload = isInitCall
        ? { message }
        : buildWhatsAppPayload(message, uuidv4());

      const axiosInstance = isInitCall ? axios : axiosWithAuth;

      try {
        const response = await axiosInstance.post(url, payload, {
          withCredentials: !isInitCall,
          signal: abortControllerRef.current.signal,
        });

        return response.data;
      } catch (error) {
        if (error.name === 'AbortError') {
          console.log('Request was cancelled');
          return null;
        }
        throw error;
      }
    },
    [buildApiUrl, buildWhatsAppPayload]
  );

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return { sendMessage };
};
