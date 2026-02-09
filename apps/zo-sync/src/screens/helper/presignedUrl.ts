import { UploadToS3 } from '@zonofi/sync-components';
import {
  getWorkspaceId,
  useAppSelector,
  useTriggerSFTPMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/sync-store';
import { useState } from 'react';
import { toast } from 'react-toastify';
import {
  ConfigData,
  LocalFile,
  UploadStatus,
  PresignedUrlResponse,
} from '@zonofi/sync-store';

const CHUNK_SIZE = 10;
const DEFAULT_FILE_TYPE = 'application/pdf';
const LOG_FILE_TYPE = 'text/plain';
const SYNC_TYPE = 'AUTOMATIC';
const base64ToPdfUri = (base64: string): string =>
  `data:application/pdf;base64,${base64}`;

const getBaseFileName = (fileName: string): string =>
  fileName?.split('.').slice(0, -1).join('.') || 'unknown';

const getUploadFileName = (
  fileName: string,
  isSftpUpload: boolean = false
): string => (isSftpUpload ? fileName : getBaseFileName(fileName));

const createPresignedUrlMap = (
  presignedUrls: PresignedUrlResponse[]
): Map<string, string> =>
  new Map(
    presignedUrls.map((item) => {
      const fileName = item.fileName?.split('/').pop() || item.fileName;
      return [fileName, item.presignedUrl];
    })
  );

const getCustomSettings = (configData: ConfigData) => {
  const settings = configData?.settings as any;
  const companies = Array.isArray(settings?.companies)
    ? settings.companies
    : [];
  return (
    companies.find((company: any) => company?.companyType === 'CUSTOM') || {}
  );
};

const getFolderPath = (configData: ConfigData): string | undefined => {
  const erpSystemCode = configData?.userData?.selectedErpType;
  if (erpSystemCode === 'TALLY') {
    return configData?.settings?.invoicedFolderPath;
  } else if (erpSystemCode === 'CUSTOM') {
    // Get folder path from CUSTOM company object, fallback to settings root level
    const customSettings = getCustomSettings(configData);
    return (
      customSettings?.invoicedFolderPathCustom ||
      configData?.settings?.invoicedFolderPathCustom
    );
  }
  return undefined;
};

const validateFolderPath = (configData: ConfigData): boolean => {
  const erpSystemCode = configData?.userData?.selectedErpType;

  if (erpSystemCode === 'TALLY') {
    if (!configData?.settings?.invoicedFolderPath) {
      toast.warn('Invoice folder path is not configured.');
      return false;
    }
  } else if (erpSystemCode === 'CUSTOM') {
    // Check folder path in CUSTOM company object, fallback to settings root level
    const customSettings = getCustomSettings(configData);
    const invoicedFolderPathCustom =
      customSettings?.invoicedFolderPathCustom ||
      configData?.settings?.invoicedFolderPathCustom;

    if (!invoicedFolderPathCustom) {
      toast.warn('Invoice folder path is not configured.');
      return false;
    }
  }

  return true;
};

const splitFilesBySftpUpload = (
  files: LocalFile[]
): { matchedFiles: LocalFile[]; unmatchedFiles: LocalFile[] } => {
  const matchedFiles = files.filter((file) => !file.isSftpUpload);
  const unmatchedFiles = files.filter((file) => file.isSftpUpload);
  return { matchedFiles, unmatchedFiles };
};

export const useUploadFiles = () => {
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const [triggerSFTP] = useTriggerSFTPMutation();
  const [isSyncing, setIsSyncing] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);

  const triggerSFTPSync = async (): Promise<void> => {
    // @ts-ignore
    const pref: ConfigData = await window.electron?.getPreferences();
    await triggerSFTP({
      params: {
        workspaceId: pref?.userData?.workspaceId,
        syncType: SYNC_TYPE,
        erpSystemCode: pref?.userData?.selectedErpType,
      },
    });
  };

  const uploadFileChunk = async (
    chunk: LocalFile[],
    presignedUrlMap: Map<string, string>,
    folderPath: string,
    isSftpUpload: boolean = false
  ): Promise<UploadStatus[]> => {
    const uploadStatus: UploadStatus[] = [];

    for (const file of chunk) {
      const keyFileName = getUploadFileName(file.fileName, isSftpUpload);
      const presignedUrl = presignedUrlMap.get(keyFileName);

      if (!presignedUrl) {
        console.warn(
          `No presigned URL found for file: ${file.fileName} (key: ${keyFileName})`
        );
        uploadStatus.push({ fileName: file.fileName, status: 'notSynced' });
        continue;
      }

      try {
        const blobFile = base64ToPdfUri(file.base64Content);
        await UploadToS3(presignedUrl, {
          uri: blobFile,
          type: file.fileType || DEFAULT_FILE_TYPE,
        });

        // @ts-ignore
        await window.electron.moveLocalInvoicesFiles({ folderPath });
        uploadStatus.push({ fileName: file.fileName, status: 'synced' });
      } catch (error) {
        console.error(`Error uploading ${file.fileName} to S3:`, error);
        uploadStatus.push({ fileName: file.fileName, status: 'notSynced' });
      }
    }

    return uploadStatus;
  };

  const fetchAndUploadLocalFiles = async (
    entity: string,
    isSftpUpload?: boolean
  ) => {
    try {
      setIsSyncing(true);

      // @ts-ignore
      const configData: ConfigData = await window.electron?.getPreferences();

      if (!validateFolderPath(configData)) {
        setIsSyncing(false);
        return;
      }

      const folderPath = getFolderPath(configData);

      // @ts-ignore
      const response = await window.electron.getLocalInvoiceFiles({
        folderPath,
      });

      if (!response?.success) {
        toast.warn(response?.message || 'Sync failed! Please try again.');
        return;
      }

      const files: LocalFile[] = response?.files ?? [];

      if (!files.length) {
        toast.warn('Sync failed! No files found in the selected folder.');
        return;
      }

      // const { matchedFiles, unmatchedFiles } = splitFilesBySftpUpload(files);

      // console.log(
      //   `Matched files: ${matchedFiles.length}, Unmatched files: ${unmatchedFiles.length}`
      // );

      const allUploadStatus: UploadStatus[] = [];

      // Helper function to upload file chunks
      const uploadFileChunks = async (
        fileList: LocalFile[],
        isSftpUpload: boolean = false
      ): Promise<void> => {
        if (fileList.length === 0) return;

        const fileChunks = Array.from(
          { length: Math.ceil(fileList.length / CHUNK_SIZE) },
          (_, i) => fileList.slice(i * CHUNK_SIZE, i * CHUNK_SIZE + CHUNK_SIZE)
        );

        for (const chunk of fileChunks) {
          const fileNames = chunk.map((file) =>
            getUploadFileName(file.fileName, isSftpUpload)
          );

          const uploadResponse = await uploadDocument({
            params: {
              workspaceId: configData.userData?.workspaceId || workspaceId,
              sellerWorkspaceId:
                configData.userData?.workspaceId || workspaceId,
            },
            body: {
              files: fileNames.map((fileName, index) => ({
                contentType: chunk[index]?.fileType || DEFAULT_FILE_TYPE,
                fileName,
              })),
              entity,
              ...(isSftpUpload && { isSftpUpload: true }),
            },
          })?.unwrap();

          if (!uploadResponse?.presignedUrls?.[0]?.presignedUrl) {
            return;
          }

          const presignedUrlMap = createPresignedUrlMap(
            uploadResponse?.presignedUrls ?? []
          );
          const chunkUploadStatus = await uploadFileChunk(
            chunk,
            presignedUrlMap,
            folderPath!,
            isSftpUpload
          );
          allUploadStatus.push(...chunkUploadStatus);
        }
      };
      if (configData?.userData?.selectedErpType === 'CUSTOM') {
        await uploadFileChunks(files, isSftpUpload);
        await triggerSFTPSync();
      } else {
        // Commented out matched/unmatched files concept - normal flow for tally upload
        // await uploadFileChunks(matchedFiles, false);
        // await uploadFileChunks(unmatchedFiles, true);
        await uploadFileChunks(files, false);
      }
      // if (unmatchedFiles.length > 0) {
      //   await triggerSFTPSync();
      // }

      if (allUploadStatus.length) {
        // @ts-ignore
        await window.electron?.createExcelFile(allUploadStatus);
      }

      toast.success('Sales vouchers uploaded successfully!.');
    } catch (error) {
      console.log('Presigned error', error);
      console.error('Error during fetch and upload process:', error);
      toast.error('File upload failed!');
    } finally {
      setIsSyncing(false);
    }
  };

  const uploadLogFiles = async () => {
    try {
      // @ts-ignore
      const logManagerInfo = await window.electron?.getLogManager();
      if (!logManagerInfo) {
        console.warn('Log manager not available');
        return;
      }

      const currentLogFile = logManagerInfo.getCurrentLogFilePath;

      // @ts-ignore
      const logContent = await window.electron?.readLogFile(currentLogFile);
      if (!logContent) {
        console.warn('No log content to upload');
        return;
      }

      const fileName = logManagerInfo.currentFile;
      // @ts-ignore
      const configData: ConfigData = await window.electron?.getPreferences();

      // Get presigned URL for log upload
      const uploadResponse = await uploadDocument({
        params: {
          workspaceId: configData?.userData?.workspaceId || workspaceId,
          sellerWorkspaceId: configData?.userData?.workspaceId || workspaceId,
        },
        body: {
          files: [
            {
              contentType: LOG_FILE_TYPE,
              fileName: fileName,
            },
          ],
        },
      })?.unwrap();

      if (!uploadResponse?.presignedUrls?.[0]?.presignedUrl) {
        console.error('Failed to get presigned URL for log upload');
        return;
      }

      const presignedUrl = uploadResponse.presignedUrls[0].presignedUrl;

      // Convert log content to base64 using browser-compatible method
      const base64Content = btoa(unescape(encodeURIComponent(logContent)));
      const logFileUri = `data:text/plain;base64,${base64Content}`;

      // Upload to S3
      await UploadToS3(presignedUrl, {
        uri: logFileUri,
        type: LOG_FILE_TYPE,
      });

      console.log(`Log file uploaded successfully`);
    } catch (error) {
      console.error('Error uploading log file:', error);
    }
  };

  return {
    fetchAndUploadLocalFiles,
    uploadLogFiles,
    isSyncing,
  };
};
