import { UploadToS3 } from '@zonofi/sync-components';
import {
  getWorkspaceId,
  useAppSelector,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/sync-store';
import { useState } from 'react';
import { toast } from 'react-toastify';

// 🛠 Export this as a custom hook
export const useUploadFiles = () => {
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const [isSyncing, setIsSyncing] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);

  const fetchAndUploadLocalFiles = async () => {
    try {
      setIsSyncing(true);

      // @ts-ignore
      const configData = await window.electron?.getPreferences();
      if (!configData?.settings?.invoicedFolderPath) {
        toast.warn('Invoice folder path is not configured.');
        setIsSyncing(false);
        return;
      }

      // @ts-ignore
      const response = await window.electron.getLocalInvoiceFiles({
        folderPath: configData.settings.invoicedFolderPath,
      });

      const files: {
        base64Content: string;
        fileName: string;
        fileType: string;
      }[] = response?.files ?? [];

      if (!files.length) {
        toast.warn('Sync failed! No files found in the selected folder.');
        setIsSyncing(false);
        return;
      }

      const chunkSize = 5;
      const fileChunks = Array.from(
        { length: Math.ceil(files.length / chunkSize) },
        (_, i) => files.slice(i * chunkSize, i * chunkSize + chunkSize)
      );

      for (const chunk of fileChunks) {
        const fileNames = chunk.map(
          (file) =>
            file?.fileName?.split('.').slice(0, -1).join('.') || 'unknown'
        );

        const uploadResponse = await uploadDocument({
          params: {
            workspaceId: workspaceId || configData.userData?.workspaceId,
            sellerWorkspaceId: workspaceId || configData.userData?.workspaceId,
          },
          body: fileNames.map((fileName, index) => ({
            documentType: 'DRIVE',
            mimeType: chunk[index]?.fileType || 'application/pdf',
            subType: 'ERP_DOCUMENTS_INVOICES',
            fileName,
          })),
        })?.unwrap();

        const presignedUrlMap = new Map(
          uploadResponse?.presignedUrls?.map((item) => [
            item.fileName,
            item.presignedUrl,
          ]) ?? []
        );

        for (const file of chunk) {
          const baseFileName =
            file?.fileName?.split('.').slice(0, -1).join('.') || 'unknown';
          const presignedUrl = presignedUrlMap.get(baseFileName);

          if (!presignedUrl) {
            console.warn(
              `No presigned URL found for file: ${file?.fileName} (base: ${baseFileName})`
            );
            continue;
          }

          const blobFile = base64ToPdfUri(file?.base64Content);

          try {
            await UploadToS3(presignedUrl, {
              uri: blobFile,
              type: file?.fileType || 'application/pdf',
            });
          } catch (uploadError) {
            console.error(
              `Error uploading ${file?.fileName} to S3:`,
              uploadError
            );
          }
        }
      }

      toast.success('All files uploaded successfully.');
    } catch (error) {
      console.error('Error during fetch and upload process:', error);
      toast.error('File upload failed!');
    } finally {
      setIsSyncing(false);
    }
  };

  function base64ToPdfUri(base64: string) {
    return `data:application/pdf;base64,${base64}`;
  }

  return {
    fetchAndUploadLocalFiles,
    isSyncing,
  };
};
