import {
  createZoFileResponse,
  FileObject,
  FileOperationsEnum,
  FolderPath,
  getWorkspaceId,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useUpdateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';

interface useFileManagerCRUDProps {
  fetchFolderContents: ({
    id,
    documentType,
    subType,
    type,
    name,
    suffix,
  }: FileObject) => void;
  folderPath: FolderPath;
}

export const useFileManagerCRUD = ({
  fetchFolderContents,
  folderPath,
}: useFileManagerCRUDProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [areFilesBeingUploaded, setAreFilesBeingUploaded] =
    useState<boolean>(false);
  const [createFolderOpen, setCreateFolderOpen] = useState<boolean>(false);
  const [folderName, setFolderName] = useState<string>('');
  const [toastObj, setToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
  }>({ displayToast: false, toastMessage: '' });
  const [totalUploadProgress, setTotalUploadProgress] = useState<number>(0);
  const [createZoFolderReq, createZoFolderRes] =
    useCreateZoFileObjectsMutation();
  const [uploadFilesReq] = useCreateZoFileObjectsMutation();
  const [updateZoFileObjectsReq, updateZoFileObjectsRes] =
    useUpdateZoFileObjectsMutation();

  const fetchCurrentPathContents = useCallback(() => {
    const { id, documentType, name, subType, suffix } = folderPath;
    fetchFolderContents({
      id,
      documentType,
      subType,
      suffix,
      type: 'folder',
      name,
    });
  }, [fetchFolderContents, folderPath]);

  const handleCreateFolder = useCallback(() => {
    const suffix = folderPath.suffix
      ? folderPath.suffix + folderName
      : folderName;
    createZoFolderReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        uploadReq: [
          {
            name: folderName,
            documentType: folderPath.documentType,
            suffix: `${suffix}/`,
            ...(folderPath.subType ? { subType: folderPath.subType } : {}),
            type: 'folder',
          },
        ],
      },
    });
  }, [createZoFolderReq, folderName, folderPath, workspaceId]);

  const handleDelete = useCallback(
    ({ name, id, documentType, subType, suffix, type }: FileObject) => {
      const payload = [
        {
          action: FileOperationsEnum.DELETE,
          suffix: suffix,
          ...(subType ? { subType: subType } : {}),
          type: type,
          documentType: documentType,
        },
      ];

      updateZoFileObjectsReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          request: payload,
        },
      });
    },
    [updateZoFileObjectsReq, workspaceId]
  );

  const handleDownloadFile = useCallback(
    ({ name, id, documentType, subType, suffix }: FileObject) => {
      const payload = [
        {
          action: FileOperationsEnum.DOWNLOAD,
          documentType: documentType,
          ...(suffix ? { suffix: suffix } : {}),
          ...(subType ? { subType: subType } : {}),
          type: 'file',
        },
      ];
      updateZoFileObjectsReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          request: payload,
        },
      });
    },
    [updateZoFileObjectsReq, workspaceId]
  );

  const handleMoveFile = useCallback(
    ({
      moveItem,
      destinationFolder,
    }: {
      moveItem: FileObject;
      destinationFolder: FileObject;
    }) => {
      let targetPath = 'drive/' + destinationFolder?.id;
      targetPath = targetPath.endsWith('/')
        ? targetPath.slice(0, -1)
        : targetPath;
      const request = [
        {
          action: 'move',
          suffix: moveItem?.suffix,
          targetPath: targetPath,
          type: 'file',
          documentType: moveItem?.documentType,
        },
      ];
      updateZoFileObjectsReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          request: request,
        },
      });
    },
    [updateZoFileObjectsReq, workspaceId]
  );

  const handleUploadFile = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;

    input.onchange = () => {
      if (!input.files || input.files.length === 0) return;
      const files = Array.from(input.files);
      let prefix = folderPath?.suffix;
      prefix = prefix?.endsWith('/') ? prefix : prefix + '/';
      uploadFiles(files, prefix);
    };

    input.click();
  };

  const handleUploadFolder = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.webkitdirectory = true;
    input.multiple = true;

    input.onchange = () => {
      if (!input.files || input.files.length === 0) return;
      const files = Array.from(input.files);
      let prefix = folderPath.suffix;
      prefix = prefix.endsWith('/') ? prefix : prefix + '/';

      uploadFiles(
        files,
        prefix,
        (file) => prefix + file.webkitRelativePath.replace(/\\/g, '/')
      );
    };

    input.click();
  };

  const handleViewFile = useCallback(
    ({ name, id, documentType, subType, suffix }: FileObject) => {
      const payload = [
        {
          action: FileOperationsEnum.VIEW,
          documentType: documentType,
          ...(suffix ? { suffix: suffix } : {}),
          ...(subType ? { subType: subType } : {}),
          type: 'file',
        },
      ];
      updateZoFileObjectsReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          request: payload,
        },
      });
    },
    [updateZoFileObjectsReq, workspaceId]
  );

  const uploadFiles = async (
    files: File[],
    prefix: string,
    getPath?: (file: File) => string
  ) => {
    const uploadReq = files.map((file) => {
      let suffix = getPath ? getPath(file) : prefix + file.name;
      suffix = suffix.startsWith('/') ? suffix.slice(1) : suffix;
      return {
        name: file.name,
        subType: folderPath.subType,
        suffix: suffix,
        documentType: folderPath.documentType,
        type: 'file',
      };
    });
    setAreFilesBeingUploaded(true);

    const fileProgressMap = new Map<string, number>();

    const updateProgress = (fileName: string, percent: number) => {
      fileProgressMap.set(fileName, percent);
      const total =
        Array.from(fileProgressMap.values()).reduce((a, b) => a + b, 0) /
        files.length;
      setTotalUploadProgress(Math.round(total));
    };

    try {
      const response = await uploadFilesReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          uploadReq: uploadReq,
        },
      }).unwrap();

      const urls = response?.data;

      await Promise.all(
        urls.map(async (urlObj: createZoFileResponse) => {
          const file = files.find((f) => {
            if (getPath) {
              return getPath(f).endsWith(urlObj.fileName);
            } else {
              return f.name === urlObj.fileName;
            }
          });
          if (!file) return;

          await uploadWithProgress(file, urlObj.presignedUrl, updateProgress);

          const uploadResponse = await fetch(urlObj.presignedUrl, {
            method: 'PUT',
            body: file,
            headers: { 'Content-Type': file.type },
          });

          if (!uploadResponse.ok)
            throw new Error(`Upload failed for ${file.name}`);
        })
      );

      setToastObj({ toastMessage: 'Upload Successful', displayToast: true });
      fetchCurrentPathContents();
    } catch (err) {
      console.error(err);
    } finally {
      setAreFilesBeingUploaded(false);
    }
  };

  const uploadWithProgress = (
    file: File,
    url: string,
    onProgress: (fileName: string, percent: number) => void
  ): Promise<void> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('PUT', url);

      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(file.name, percent);
        }
      });

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) resolve();
        else reject(new Error(`Upload failed for ${file.name}`));
      };

      xhr.onerror = () => reject(new Error(`Network error for ${file.name}`));
      xhr.setRequestHeader('Content-Type', file.type);
      xhr.send(file);
    });
  };

  useEffect(() => {
    if (createZoFolderRes?.isSuccess) {
      setCreateFolderOpen(false);
      setFolderName('');
      fetchCurrentPathContents();
    }
  }, [
    createZoFolderRes,
    fetchCurrentPathContents,
    setCreateFolderOpen,
    setFolderName,
  ]);

  useEffect(() => {
    if (updateZoFileObjectsRes?.isSuccess) {
      const action =
        updateZoFileObjectsRes?.originalArgs?.body?.request[0]?.action;
      switch (action) {
        case FileOperationsEnum.DELETE:
          fetchCurrentPathContents();
          break;
        case FileOperationsEnum.VIEW:
        case FileOperationsEnum.DOWNLOAD: {
          const url = updateZoFileObjectsRes?.data?.data[0]?.presignedUrl;
          if (url) {
            window.open(url, '_blank', 'noopener, noreferrer');
          }
          break;
        }
        case FileOperationsEnum.MOVE:
          fetchCurrentPathContents();
          break;
        default:
          break;
      }
    }
  }, [updateZoFileObjectsRes]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setToastObj({
        displayToast: false,
        toastMessage: '',
      });
    }, 5000);

    return () => clearTimeout(timer);
  }, [toastObj]);

  return {
    areFilesBeingUploaded,
    createFolderOpen,
    folderName,
    handleCreateFolder,
    handleDelete,
    handleDownloadFile,
    handleMoveFile,
    handleUploadFile,
    handleUploadFolder,
    handleViewFile,
    isCreatingFolder: createZoFolderRes?.isLoading,
    setCreateFolderOpen,
    setFolderName,
    toastObj,
    totalUploadProgress,
    uploadFiles,
  };
};
