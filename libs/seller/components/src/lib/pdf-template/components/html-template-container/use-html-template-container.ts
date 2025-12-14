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

  return {
    activeTab,
    setActiveTab,
    isEdit,
    setIsEdit,
  };
};
