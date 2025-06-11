import {
  DocumentRequest,
  RedingtonMediaRequest,
} from '@zonofi/seller-rtk-store';
import { GenerateLinkParams } from '../components/interface';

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
