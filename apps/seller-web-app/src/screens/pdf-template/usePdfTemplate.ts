import { triggerToastMessage } from '@zonofi/seller-design-system';
import {
  embedFiles,
  getWorkspaceId,
  ListZoFileResponse,
  TEmplateFildUpload,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useListZoFilePrefixesMutation,
  usePreviewDocumentMutation,
  UserSelectedZoFileResponse,
  useUpdateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import { useOuterClick } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
const items = [
  {
    id: 'dispach_note',
    name: 'Dispatch note',
  },
  {
    id: 'Ledger',
    name: 'Ledger',
  },
  {
    id: 'credit_note',
    name: 'Credit note',
  },
  {
    id: 'debit_note',
    name: 'Debit note',
  },
  {
    id: 'invoice',
    name: 'Invoice',
  },
];
const dropdownOptions = [
  {
    value: TEmplateFildUpload.INVOICE,
    label: 'Invoice',
  },
  {
    value: TEmplateFildUpload.DISPACH_NOTE,
    label: 'Disptch Note',
  },
  {
    value: TEmplateFildUpload.PAYMENT_RECEIPT,
    label: 'Payment Recceipt',
  },
  {
    value: TEmplateFildUpload.CREDIT_NOTE,
    label: 'Credit Note',
  },
  {
    value: TEmplateFildUpload.DEBIT_NOTE,
    label: 'Debit Note',
  },
  {
    value: TEmplateFildUpload.LEDGER,
    label: 'Ledger',
  },
];

enum DocumentType {
  INVOICE = 'invoice',
  PAYMENT = 'payment',
  CREDIT_NOTE = 'credit-note',
  DEBIT_NOTE = 'debit-note',
  DISPATCH_NOTE = 'dispatch-note',
}

export const TEMPLATE_TO_DOCUMENT_TYPE: Record<string, DocumentType> = {
  'Invoice.html': DocumentType.INVOICE,
  'Payment.html': DocumentType.PAYMENT,
  'Credit_note.html': DocumentType.CREDIT_NOTE,
  'Debit_note.html': DocumentType.DEBIT_NOTE,
};

// const documentType =
//   activeTemplate?.name &&
//   TEMPLATE_TO_DOCUMENT_TYPE[activeTemplate.name];

export const usePdfTemplate = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [activeSelection, setActiveSelection] = useState<{
    value: TEmplateFildUpload;
    label: string;
  }>(dropdownOptions[0]);
  const [activeTemplate, setActiveTemplate] = useState<
    ListZoFileResponse | UserSelectedZoFileResponse
  >();
  const [selectedDocumentNumber, setSelectedDocumentNumber] = useState<
    string | null
  >(null);
  const [renameModal, setRenameModal] = useState<boolean>(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [content, setContent] = useState<string>();
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [renameInput, setRenameInput] = useState<string>('');

  const [fetchTemplateFolder, fetchTEmplateFolderRes] =
    useListZoFilePrefixesMutation();
  const [updateZoFileObjectsReq, updateZoFileObjectsRes] =
    useUpdateZoFileObjectsMutation();
  const [createZoFileObjects] = useCreateZoFileObjectsMutation();
  const [previewDocument, { isLoading: isPreviewLoading }] =
    usePreviewDocumentMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  const extractS3Info = (presignedUrl: string) => {
    const url = new URL(presignedUrl);

    const hostParts = url.hostname.split('.');
    const bucket = hostParts[0];

    const key = url.pathname.startsWith('/')
      ? url.pathname.slice(1)
      : url.pathname;

    return { bucket, key };
  };
  const uploadRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.year-month-dropdown-button'))
      return;
    setIsDropdownOpen(false);
  });
  const fetchZoFileList = () => {
    fetchTemplateFolder({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: 'templates',
      },
    });
  };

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

      toast.success('HTML saved successfully');
      console.log('Upload success');
    } catch (error) {
      console.error('Save failed', error);
      toast.error('Save failed');
    } finally {
      fetchZoFileList();
    }
  };
  const handleUploadFile = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;

    input.onchange = async () => {
      if (!input.files || input.files.length === 0) return;

      if (input.files.length > 1000) {
        alert(
          `Cannot upload more than 1000 files. You have selected ${input.files.length} files`
        );
        return;
      }

      const filesArray = Array.from(input.files);
      const suffix = activeSelection?.value || '';

      const uploadReq = filesArray.map((file) => {
        return {
          name: suffix,
          suffix: suffix,
          documentType: 'templates',
          type: 'file',
        };
      });

      try {
        // Get presigned URLs for all files
        const response = await createZoFileObjects({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            uploadReq: uploadReq,
          },
        }).unwrap();

        const urlDataList = response?.data || [];
        const extractedObjects: embedFiles[] = [];

        // Upload each file using its corresponding presigned URL
        await Promise.all(
          urlDataList.map(async (urlObj, index) => {
            const file = filesArray[index];
            const object = extractS3Info(urlObj?.presignedUrl);
            extractedObjects.push(object);

            const uploadResponse = await fetch(urlObj.presignedUrl, {
              method: 'PUT',
              body: file,
              headers: {
                'Content-Type': file.type,
              },
            });

            if (!uploadResponse.ok) {
              console.error(`Upload failed for ${file.name}`, uploadResponse);
              throw new Error(`Upload failed for ${file.name}`);
            }
          })
        );

        fetchZoFileList();
        setRenameModal(false);
        console.log('All files uploaded successfully.');
      } catch (err) {
        toast.error('Upload failed');
      }
    };

    input.click();
  };

  const handleRenameFileName = () => {
    const payload = {
      action: 'rename',
      suffix: activeTemplate?.id,
      type: 'file',
      documentType: 'templates',
      newSuffix: renameInput,
    };

    updateZoFileObjectsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: [payload],
      },
    });
  };

  const handleZoFileDelete = async (suffix: string) => {
    const payload = {
      action: 'delete',
      suffix: suffix,
      type: 'file',
      documentType: 'templates',
    };

    updateZoFileObjectsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: [payload],
      },
    });
  };

  const handleDocumentNumberSelected = async (documentNumber: string) => {
    if (!workspaceId) {
      triggerToastMessage({
        message: 'Workspace ID not found',
        type: 'error',
      });
      return;
    }

    try {
      const response = await previewDocument({
        params: {
          workspaceId: workspaceId,
        },
        body: {
          documentType: 'invoice',
          documentNumber: documentNumber,
        },
      }).unwrap();

      setActiveTemplate({
        ...activeTemplate,
        selectedDocumentNumber: documentNumber,
      });
      setContent(response.data.html);

      triggerToastMessage({
        message: 'Invoice selected successfully',
        type: 'success',
      });
    } catch (error: any) {
      console.error('Error previewing document:', error);
      triggerToastMessage({
        message: error?.data?.message || 'Failed to preview invoice',
        type: 'error',
      });
    }
  };

  const downloadHtml = () => {
    const blob = new Blob([content], { type: `${activeTemplate?.name}/html` });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTemplate?.name || 'template.html'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    fetchZoFileList();
  }, []);

  useEffect(() => {
    if (updateZoFileObjectsRes?.isSuccess) {
      fetchZoFileList();

      toast.success('ZoFile updated successfully');
    }
  }, [updateZoFileObjectsRes]);

  return {
    items,
    isDropdownOpen,
    selectedDocumentNumber,
    setSelectedDocumentNumber,
    setIsDropdownOpen,
    dropdownOptions,
    setActiveSelection,
    handleUploadFile,
    setActiveTemplate,
    activeTemplate,
    content,
    setContent,
    downloadHtml,
    handleZoFileDelete,
    setRenameModal,
    renameModal,
    renameInput,
    setRenameInput,
    handleRenameFileName,
    fetchTEmplateFolderRes,
    uploadRef,
    openMenuId,
    setOpenMenuId,
    handleSave,
    copiedPath,
    setCopiedPath,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    handleDocumentNumberSelected,
    isPreviewLoading,
  };
};
