import {
  getWorkspaceId,
  ListZoFileResponse,
  useAppSelector,
  useCreateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';
import { toast } from 'react-toastify';

interface useHtmlTemplateContainerProps {
  content: string;
  activeTemplate: ListZoFileResponse;
}

export const useHtmlTemplateContainer = ({
  content,
  activeTemplate,
}: useHtmlTemplateContainerProps) => {
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [createZoFileObjects] = useCreateZoFileObjectsMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const handleSave = async () => {
    try {
      const file = new File([content], 'index.html', { type: 'text/html' });
      const updateFileName = activeTemplate?.isDefault
        ? `${activeTemplate?.id || 'file'}-${Math.random().toString(36).slice(2, 8)}`
        : (activeTemplate?.id ?? '');

      // Step 1: request a presigned URL
      const response = await createZoFileObjects({
        params: { sellerWorkspaceId: workspaceId },
        body: {
          uploadReq: [
            {
              name: updateFileName || '',
              suffix: activeTemplate?.id || '',
              documentType: 'templates',
              type: 'file',
            },
          ],
        },
      }).unwrap();

      const presigned = response.data?.[0];
      if (!presigned?.presignedUrl) {
        throw new Error('Failed to get presigned URL');
      }

      // Step 2: upload HTML content to S3
      const uploadResponse = await fetch(presigned.presignedUrl, {
        method: 'PUT',
        body: file,
        headers: {
          'Content-Type': 'text/html',
        },
      });

      if (!uploadResponse.ok) {
        throw new Error('Upload failed');
      }
      setIsEdit(false);

      toast.success('HTML saved to server successfully');
      console.log('Upload success');
    } catch (error) {
      console.error('Save failed', error);
      toast.error('Save failed');
    }
  };

  return {
    activeTab,
    setActiveTab,
    isEdit,
    setIsEdit,
    handleSave,
  };
};
