import {
  ChonkyActions,
  ChonkyFileActionData,
  defineFileAction,
  FileArray,
  FileData,
} from 'chonky';
import React, { useCallback, useEffect, useState } from 'react';
import {
  getWorkspaceId,
  updateObj,
  updateZoFileResponse,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useListZoFilePrefixesMutation,
  useUpdateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import './zo-file-manager.scss';
import { toast } from 'react-toastify';

export const useZoFileManager = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [error, setError] = useState<string | null>(null);
  const [folderPrefix, setKeyPrefix] = useState<string>('drive/');
  const [files, setFiles] = useState<FileArray>([]);
  const [loading, setLoading] = useState(false);
  const [fetchZoFilePrefixes] = useListZoFilePrefixesMutation();
  const [createZoFileObjects] = useCreateZoFileObjectsMutation();
  const [updateZoFileObjects] = useUpdateZoFileObjectsMutation();

  function joinPath(...parts: string[]) {
    return parts.filter(Boolean).join('/').replace(/\/+/g, '/');
  }

  const ShowTagsAction = defineFileAction({
    id: 'show_tags',
    button: {
      name: 'Tags',
      icon: 'tags',
    },
  });

  const AddTagsAction = defineFileAction({
    id: 'add_tags',
    button: {
      name: 'Add Tags',
      icon: 'edit',
      toolbar: true,
      contextMenu: true,
    },
    requiresSelection: true,
  });

  const UploadFileAction = defineFileAction({
    id: 'upload_file',
    button: {
      name: 'Upload File',
      icon: 'upload',
      toolbar: true,
    },
  });

  const UploadFolderAction = defineFileAction({
    id: 'upload_folder',
    button: {
      name: 'Upload Folder',
      icon: 'folder-plus',
      toolbar: true,
    },
  });

  const CreateFolderAction = defineFileAction({
    id: 'create_folder',
    button: {
      name: 'Create Folder',
      icon: 'folder',
      toolbar: true,
    },
  });

  const folderChain = React.useMemo(() => {
    let folderChain: FileArray;
    if (folderPrefix === 'drive/') {
      folderChain = [];
    } else {
      let currentPrefix = '';
      folderChain = folderPrefix
        .replace(/\/*$/, '')
        .split('/')
        .map((prefixPart): FileData => {
          currentPrefix = currentPrefix
            ? joinPath(currentPrefix, prefixPart)
            : prefixPart;
          return {
            id: currentPrefix,
            name: prefixPart,
            isDir: true,
          };
        });
    }
    folderChain.unshift({
      id: 'drive',
      name: 'drive',
      isDir: true,
    });
    return folderChain;
  }, [folderPrefix]);

  const fetchZoFileContents = useCallback(
    async (prefix: string): Promise<FileArray> => {
      setLoading(true);
      try {
        const response = await fetchZoFilePrefixes({
          workspaceId: workspaceId,
          prefix,
        }).unwrap();

        return response.data;
      } catch (err) {
        console.error(err);
        toast.error('Could not load folder contents');
        return [];
      } finally {
        setLoading(false);
      }
    },
    [folderPrefix]
  );

  const handleUploadFolder = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.webkitdirectory = true;
    input.multiple = true;

    input.onchange = async () => {
      if (!input.files || input.files.length === 0) return;

      const files = Array.from(input.files);
      const prefix = folderPrefix.endsWith('/')
        ? folderPrefix
        : folderPrefix + '/';

      const uploadReq = files.map((file) => ({
        name: file.name,
        path: prefix + file.webkitRelativePath.replace(/\\/g, '/'), // preserve subfolders
        type: 'file',
      }));

      try {
        const response = await createZoFileObjects({
          workspaceId: workspaceId,
          uploadReq,
        }).unwrap();

        const urls: any = response?.data;

        await Promise.all(
          urls.map(async (urlObj: any) => {
            const file = files.find(
              (f) =>
                f.webkitRelativePath.replace(/\\/g, '/').split('/').pop() ===
                urlObj.fileName
            );
            if (!file) return;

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

        console.log('All files uploaded successfully.');
        const updatedFiles = await fetchZoFileContents(folderPrefix);
        setFiles(updatedFiles);
      } catch (err: any) {
        console.error(err);
        setError(err.message || 'Upload failed');
      }
    };

    input.click();
  };

  const handleUploadFile = async () => {
    const input = document.createElement('input');
    input.type = 'file';

    input.onchange = async () => {
      if (!input.files || input.files.length === 0) return;

      const file = input.files[0];
      const path = folderPrefix.endsWith('/')
        ? folderPrefix + file.name
        : folderPrefix + '/' + file.name;

      const uploadReq = [
        {
          name: file.name,
          path,
          type: 'file',
        },
      ];

      try {
        const response = await createZoFileObjects({
          workspaceId: workspaceId,
          uploadReq,
        }).unwrap();

        const urlObj = response?.data[0];
        if (!urlObj) throw new Error('No presigned URL returned');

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

        console.log('File uploaded successfully.');
        const updatedFiles = await fetchZoFileContents(folderPrefix);
        setFiles(updatedFiles);
      } catch (err: any) {
        console.error(err);
        setError(err.message || 'Upload failed');
      }
    };

    input.click();
  };

  const handleCreateFolder = async () => {
    const folderName = prompt('Enter folder name');
    if (!folderName) return;

    const path = folderPrefix.endsWith('/')
      ? folderPrefix + folderName + '/'
      : folderPrefix + '/' + folderName + '/';

    const uploadReq = [
      {
        name: folderName,
        path,
        type: 'folder',
      },
    ];

    try {
      await createZoFileObjects({
        workspaceId: workspaceId,
        uploadReq,
      }).unwrap();

      console.log('Folder created successfully.');
      const updatedFiles = await fetchZoFileContents(folderPrefix);
      setFiles(updatedFiles);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Folder creation failed');
    }
  };

  const handleTagActions = async (selectedFiles?: FileData[]) => {
    if (!selectedFiles || selectedFiles.length === 0) {
      alert('Please select one or more files/folders to tag.');
      return;
    }

    const tagsInput = prompt('Enter tags (comma-separated):');
    if (!tagsInput) return;
    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    if (tags.length === 0) {
      alert('No valid tags entered.');
      return;
    }

    const updateObjs: updateObj[] = selectedFiles.map((file) => ({
      action: 'assign_tag',
      type: file.isDir ? 'folder' : 'file',
      path: file.id.startsWith('/') ? file.id.slice(1) : file.id,
      tags,
    }));

    try {
      const response: updateZoFileResponse = await updateZoFileObjects({
        workspaceId: workspaceId,
        request: updateObjs,
      }).unwrap();

      if (response && response.data) {
        let msg = '';
        response.data.forEach((res) => {
          msg += `${res.path}: ${res.message}\n`;
        });
        alert(`Tags updated:\n${msg}`);
        const updatedFiles = await fetchZoFileContents(folderPrefix);
        setFiles(updatedFiles);
      }
    } catch (error: any) {
      alert('Failed to update tags: ' + (error.message || error));
    }
  };

  const handleZoFileViewOrDownload = async (file, action = 'VIEW') => {
    try {
      const payload = [
        {
          action,
          path: file.id,
          type: file.isDir ? 'folder' : 'file',
        },
      ];

      const response: any = await updateZoFileObjects({
        workspaceId: workspaceId,
        request: payload,
      }).unwrap();

      if (!response && !response.data) {
        throw new Error(`Failed generatingb presigned url`);
      }

      const url = response?.data?.[0]?.presignedUrl;

      if (!url) {
        alert('Could not get presigned URL.');
        return;
      }

      window.open(url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error(err);
      alert('Error: ' + (err.message || 'Failed to get presigned URL'));
    }
  };

  const handleZoFileDelete = async (file) => {
    if (!window.confirm(`Are you sure you want to delete "${file.name}"?`))
      return;

    try {
      const payload = [
        {
          action: 'DELETE',
          path: file.id,
          type: file.isDir ? 'folder' : 'file',
        },
      ];

      const response: any = await updateZoFileObjects({
        workspaceId: workspaceId,
        request: payload,
      }).unwrap();

      if (!response || !response.data) {
        throw new Error(`Failed deleting the file or folder`);
      }

      const result = response.data[0];

      if (result.failedCount > 0) {
        alert(`Deleted with some failures: ${result.failedFiles?.join(', ')}`);
      } else if (result.message) {
        alert(result.message);
      } else {
        alert('Deleted successfully.');
      }

      const updatedFiles = await fetchZoFileContents(folderPrefix);
      setFiles(updatedFiles);
    } catch (err) {
      console.error(err);
      alert('Error: ' + (err.message || 'Failed to delete file or folder'));
    }
  };

  const handleFileAction = useCallback(
    (data: ChonkyFileActionData) => {
      if (data.id === ChonkyActions.OpenFiles.id) {
        if (data.payload.files && data.payload.files.length !== 1) return;
        if (!data.payload.targetFile) return;

        const file = data.payload.targetFile;
        if (file.isDir) {
          const newPrefix = data.payload.targetFile.isDir
            ? data.payload.targetFile.id.replace(/^\/+|\/+$/g, '') + '/'
            : data.payload.targetFile.id.replace(/^\/+|\/+$/g, '');
          console.log(`Key prefix: ${newPrefix}`);
          setKeyPrefix(newPrefix);
        } else {
          handleZoFileViewOrDownload(file, 'DOWNLOAD');
        }
      }
      if (data.id === AddTagsAction.id) {
        handleTagActions(data.state.selectedFiles);
      }

      if (data.id === ChonkyActions.DownloadFiles.id) {
        if (data.state.selectedFiles && data.state.selectedFiles.length === 1) {
          handleZoFileViewOrDownload(data.state.selectedFiles[0], 'DOWNLOAD');
        } else {
          alert('Please select exactly one file to download.');
        }
      }

      if (data.id === ChonkyActions.DeleteFiles.id) {
        if (data.state.selectedFiles && data.state.selectedFiles.length === 1) {
          handleZoFileDelete(data.state.selectedFiles[0]);
        } else {
          alert('Please select a single file or folder to delete.');
        }
      }

      if (data.id === UploadFileAction.id) {
        handleUploadFile();
      }
      if (data.id === UploadFolderAction.id) {
        handleUploadFolder();
      }
      if (data.id === CreateFolderAction.id) {
        handleCreateFolder();
      }
    },
    [
      setKeyPrefix,
      handleUploadFile,
      handleUploadFolder,
      handleCreateFolder,
      handleZoFileViewOrDownload,
      handleTagActions,
      handleZoFileDelete,
    ]
  );

  useEffect(() => {
    fetchZoFileContents(folderPrefix)
      .then((data) => {
        console.log('Raw API Data:', data);
        setFiles(data);
      })
      .catch((error) => setError(error.message));
  }, [folderPrefix, setFiles]);

  return {
    files,
    folderChain,
    handleFileAction,
    AddTagsAction,
    UploadFileAction,
    UploadFolderAction,
    CreateFolderAction,
    loading,
  };
};
