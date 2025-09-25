import { GenerateLinkParams } from '@zonofi/simulator-common';
import {
  DocumentRequest,
  RedingtonMediaRequest,
} from '@zonofi/simulator-store';

export const isDocumentRequest = (
  params: GenerateLinkParams
): params is Omit<DocumentRequest, 'workspaceId'> => {
  return !!params && 'documentType' in params;
};

export const isRedingtonMedia = (
  params: GenerateLinkParams
): params is Omit<RedingtonMediaRequest, 'workspaceId'> => {
  return !!params && 'waConfigId' in params;
};
