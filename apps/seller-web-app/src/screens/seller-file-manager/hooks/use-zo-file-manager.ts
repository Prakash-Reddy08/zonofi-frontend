import {
  ChonkyActions,
  ChonkyFileActionData,
  defineFileAction,
  FileArray,
  FileData,
} from 'chonky';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { faDownload } from '@fortawesome/free-solid-svg-icons';

import {
  getWorkspaceId,
  updateObj,
  updateZoFileResponse,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useListZoFilePrefixesMutation,
  useUpdateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import { toast } from 'react-toastify';
import { isEmpty } from 'lodash';

interface MyCustomFileData extends FileData {
  documentType: string;
  subType?: string;
  userGeneratedId?: boolean;
  userGeneratedName?: boolean;
}

export const useZoFileManager = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [error, setError] = useState<string | null>(null);
  const [folderPath, setFolderPath] = useState<{
    documentType: string;
    subType?: string;
    suffix?: string;
  }>({
    documentType: 'drive',
  });
  const [fileObjects, setFileObjects] = useState<FileArray<MyCustomFileData>>(
    []
  );
  const [files2, setFiles2] = useState<FileArray<MyCustomFileData>>([]);
  const [folderPrefix, setKeyPrefix] = useState<string>('drive/');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<FileData[]>([]);
  const [addTagsDrawerOpen, setAddTagsDrawerOpen] = useState<boolean>(false);
  const [areTagsBeingAdded, setAreTagsBeingAdded] = useState<boolean>(false);
  const [toastObj, setToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
  }>({ displayToast: false, toastMessage: '' });
  const [files, setFiles] = useState<FileArray>([]);
  const [loading, setLoading] = useState(false);
  const [documentType, setDocumentType] = useState<string>('');
  const [fetchZoFilePrefixes] = useListZoFilePrefixesMutation();
  const [fetchZoFilePrefixesReq, fetchZoFilePrefixesRes] =
    useListZoFilePrefixesMutation();
  const [createZoFileObjects] = useCreateZoFileObjectsMutation();
  const [updateZoFileObjects] = useUpdateZoFileObjectsMutation();
  const [updateZoFileObjectsReq, updateZoFileObjectsRes] =
    useUpdateZoFileObjectsMutation();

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

  const fileActions = useMemo(() => {
    return [
      ChonkyActions.EnableGridView,
      ChonkyActions.EnableCompactView,
      ChonkyActions.EnableListView,
      ChonkyActions.KeyboardClickFile,
      AddTagsAction,
      UploadFileAction,
      UploadFolderAction,
      CreateFolderAction,
      ChonkyActions.SelectAllFiles,
      ChonkyActions.ClearSelection,
      ChonkyActions.DeleteFiles,
      ChonkyActions.MoveFiles,
      ChonkyActions.DownloadFiles,
    ];
  }, [AddTagsAction, UploadFileAction, UploadFolderAction, CreateFolderAction]);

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

  const folderChain2 = useMemo(() => {
    let folderChain;
    if (folderPath.documentType === 'drive') {
      folderChain = [];
    } else {
      folderChain = [];
    }
    folderChain.unshift({
      id: '',
      name: 'drive',
      isDir: true,
      documentType: 'drive',
    });
  }, [folderPath]);

  const fetchZoFileContents = useCallback(
    async (prefix: string): Promise<FileArray> => {
      setLoading(true);
      try {
        const response = await fetchZoFilePrefixes({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            documentType: '',
            subType: '',
            suffix: '',
          },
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

  const fetchContent = useCallback(
    ({
      documentType,
      suffix,
      subType,
    }: {
      documentType: string;
      suffix?: string;
      subType?: string;
    }) => {
      fetchZoFilePrefixesReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          documentType: documentType,
          ...(suffix && { suffix: suffix }),
          ...(subType && { subType: subType }),
        },
      });
    },
    []
  );

  // const handleUploadFolder = async () => {
  //   const input = document.createElement('input');
  //   input.type = 'file';
  //   input.webkitdirectory = true;
  //   input.multiple = true;
  //   let path;

  //   input.onchange = async () => {
  //     if (!input.files || input.files.length === 0) return;

  //     const files = Array.from(input.files);
  //     const prefix = folderPrefix.endsWith('/')
  //       ? folderPrefix
  //       : folderPrefix + '/';

  //     const uploadReq = files.map((file) => ({
  //       name: file.name,
  //       path: prefix + file.webkitRelativePath.replace(/\\/g, '/'), // preserve subfolders
  //       type: 'file',
  //     }));

  //     path = uploadReq[0].path;

  //     try {
  //       const response = await createZoFileObjects({
  //         workspaceId: workspaceId,
  //         uploadReq,
  //       }).unwrap();

  //       const urls: any = response?.data;

  //       await Promise.all(
  //         urls.map(async (urlObj: any) => {
  //           const file = files.find(
  //             (f) =>
  //               f.webkitRelativePath.replace(/\\/g, '/').split('/').pop() ===
  //               urlObj.fileName
  //           );
  //           if (!file) return;

  //           const uploadResponse = await fetch(urlObj.presignedUrl, {
  //             method: 'PUT',
  //             body: file,
  //             headers: {
  //               'Content-Type': file.type,
  //             },
  //           });

  //           if (!uploadResponse.ok) {
  //             console.error(`Upload failed for ${file.name}`, uploadResponse);
  //             throw new Error(`Upload failed for ${file.name}`);
  //           }
  //         })
  //       );

  //       if (path.includes('knowledge')) {
  //         const request = [
  //           {
  //             action: 'assign_tag',
  //             type: 'folder',
  //             path: prefix,
  //             tags: ['knowledge'],
  //           },
  //         ];

  //         updateZoFileObjectsReq({
  //           workspaceId: workspaceId,
  //           request: request,
  //         });
  //       }
  //       console.log('All files uploaded successfully.');
  //       const updatedFiles = await fetchZoFileContents(folderPrefix);
  //       setFiles(updatedFiles);
  //     } catch (err: any) {
  //       console.error(err);
  //       setError(err.message || 'Upload failed');
  //     }
  //   };

  //   input.click();
  // };

  // const handleUploadFile = async () => {
  //   const input = document.createElement('input');
  //   input.type = 'file';
  //   input.multiple = true;

  //   input.onchange = async () => {
  //     if (!input.files || input.files.length === 0) return;

  //     const filesArray = Array.from(input.files);

  //     const uploadReq = filesArray.map((file) => {
  //       const path = folderPrefix.endsWith('/')
  //         ? folderPrefix + file.name
  //         : folderPrefix + '/' + file.name;

  //       return {
  //         name: file.name,
  //         path,
  //         type: 'file',
  //       };
  //     });

  //     try {
  //       // Get presigned URLs for all files
  //       const response = await createZoFileObjects({
  //         workspaceId,
  //         uploadReq,
  //       }).unwrap();

  //       const urlDataList = response?.data || [];

  //       // Upload each file using its corresponding presigned URL
  //       await Promise.all(
  //         urlDataList.map(async (urlObj, index) => {
  //           const file = filesArray[index];
  //           const path = uploadReq[index].path;

  //           const uploadResponse = await fetch(urlObj.presignedUrl, {
  //             method: 'PUT',
  //             body: file,
  //             headers: {
  //               'Content-Type': file.type,
  //             },
  //           });

  //           if (!uploadResponse.ok) {
  //             console.error(`Upload failed for ${file.name}`, uploadResponse);
  //             throw new Error(`Upload failed for ${file.name}`);
  //           }

  //           // Optionally assign 'knowledge' tag
  //           if (path.includes('knowledge')) {
  //             const request = [
  //               {
  //                 action: 'assign_tag',
  //                 type: 'file',
  //                 path,
  //                 tags: ['knowledge'],
  //               },
  //             ];
  //             await updateZoFileObjectsReq({
  //               workspaceId,
  //               request,
  //             });
  //           }
  //         })
  //       );

  //       console.log('All files uploaded successfully.');
  //       const updatedFiles = await fetchZoFileContents(folderPrefix);
  //       setFiles(updatedFiles);
  //     } catch (err: any) {
  //       console.error(err);
  //       setError(err.message || 'Upload failed');
  //     }
  //   };

  //   input.click();
  // };

  // const handleCreateFolder = async () => {
  //   const folderName = prompt('Enter folder name');
  //   if (!folderName) return;

  //   const path = folderPrefix.endsWith('/')
  //     ? folderPrefix + folderName + '/'
  //     : folderPrefix + '/' + folderName + '/';

  //   const uploadReq = [
  //     {
  //       name: folderName,
  //       path,
  //       type: 'folder',
  //     },
  //   ];

  //   try {
  //     await createZoFileObjects({
  //       workspaceId: workspaceId,
  //       uploadReq,
  //     }).unwrap();

  //     console.log('Folder created successfully.');
  //     const updatedFiles = await fetchZoFileContents(folderPrefix);
  //     setFiles(updatedFiles);
  //   } catch (err: any) {
  //     console.error(err);
  //     setError(err.message || 'Folder creation failed');
  //   }
  // };

  const handleTagActions = async (selectedFiles?: FileData[]) => {
    if (!selectedFiles || selectedFiles.length === 0) {
      alert('Please select one or more files/folders to tag.');
      return;
    }
    const path = selectedFiles[0].id;
    if (path.includes('products')) {
      setDocumentType('products');
    } else if (path.includes('invoices')) {
      setDocumentType('invoices');
    } else if (path.includes('payments')) {
      setDocumentType('payments');
    } else if (path.includes('dispatch')) {
      setDocumentType('dispatch');
    } else if (path.includes('knowledge')) {
      setDocumentType('knowledge');
    } else {
      alert('Cannot add tag to this document type.');
      return;
    }
    setSelectedFiles(selectedFiles);
    setToastObj({ displayToast: false, toastMessage: '' });
    setAddTagsDrawerOpen(true);
  };

  const handleAddTags = async () => {
    const updateObjs: updateObj[] = selectedFiles.map((file) => ({
      action: 'assign_tag',
      type: file.isDir ? 'folder' : 'file',
      suffix: file.id.startsWith('/') ? file.id.slice(1) : file.id,
      documentType: file.documentType,
      tags: selectedTags,
    }));
    setAreTagsBeingAdded(true);

    // try {
    //   const response: updateZoFileResponse = await updateZoFileObjects({
    //     workspaceId: workspaceId,
    //     request: updateObjs,
    //   }).unwrap();

    //   if (response && response.data) {
    //     const updatedFiles = await fetchZoFileContents(folderPrefix);
    //     setFiles(updatedFiles);
    //     setSelectedTags([]);
    //     setAddTagsDrawerOpen(false);
    //     setToastObj({
    //       toastMessage: 'Tags Added Successfully',
    //       displayToast: true,
    //     });
    //   }
    // } catch (error: any) {
    //   alert('Failed to update tags: ' + (error.message || error));
    // } finally {
    //   setAreTagsBeingAdded(false);
    // }
  };

  const handleZoFileViewOrDownload = (file, action = 'view') => {
    const payload = [
      {
        action,
        suffix: file.id,
        documentType: file.documentType,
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
  };

  const handleZoFileDelete = async (file) => {
    if (!window.confirm(`Are you sure you want to delete "${file.name}"?`))
      return;

    try {
      const payload = [
        {
          action: 'delete',
          ...(!file.userGeneratedId ? { suffix: file.id } : {}),
          type: file.isDir ? 'folder' : 'file',
          documentType: file.documentType,
        },
      ];

      const response: any = await updateZoFileObjects({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          request: payload,
        },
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

  // const handleZoFileMove = ({
  //   destination,
  //   fileArray,
  // }: {
  //   destination: string;
  //   fileArray: any;
  // }) => {
  //   const request = fileArray.map((item) => {
  //     return {
  //       action: 'move',
  //       path: item?.id,
  //       target: destination,
  //       type: item?.isDir ? 'folder' : 'file',
  //     };
  //   });

  //   updateZoFileObjectsReq({
  //     params
  //     workspaceId: workspaceId,
  //     request,
  //   });
  // };

  const handleFileAction = useCallback(
    (data: ChonkyFileActionData) => {
      const { payload } = data;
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
          let fileId;
          if (!file.userGeneratedId) {
            fileId = file.id.replace(/^\/+|\/+$/g, '');
          }
          const folderPath = {
            ...(!file.userGeneratedId ? { suffix: fileId } : {}),
            ...(file.subType ? { subType: file.subType as string } : {}),
            documentType: file.documentType as string,
          };
          console.log('test: folderPath: ', folderPath);
          setFolderPath(folderPath);
        } else {
          handleZoFileViewOrDownload(file, 'view');
        }
      }
      if (data.id === AddTagsAction.id) {
        handleTagActions(data.state.selectedFiles);
      }

      if (data.id === ChonkyActions.DownloadFiles.id) {
        if (data.state.selectedFiles && data.state.selectedFiles.length === 1) {
          handleZoFileViewOrDownload(data.state.selectedFiles[0], 'download');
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

      // if (data.id === ChonkyActions.EndDragNDrop.id) {
      //   const { destination, draggedFile, selectedFiles } = payload as {
      //     destination?: FileArray[0];
      //     draggedFile?: FileArray[0];
      //     selectedFiles?: FileArray[0];
      //   };
      //   if (!isEmpty(selectedFiles)) {
      //     handleZoFileMove({
      //       destination: destination?.id,
      //       fileArray: selectedFiles,
      //     });
      //   } else {
      //     handleZoFileMove({
      //       destination: destination?.id,
      //       fileArray: [draggedFile],
      //     });
      //   }
      // }

      // if (data.id === UploadFileAction.id) {
      //   handleUploadFile();
      // }
      // if (data.id === UploadFolderAction.id) {
      //   handleUploadFolder();
      // }
      // if (data.id === CreateFolderAction.id) {
      //   handleCreateFolder();
      // }
    },
    [
      setKeyPrefix,
      // handleUploadFile,
      // handleUploadFolder,
      // handleCreateFolder,
      handleZoFileViewOrDownload,
      handleTagActions,
      handleZoFileDelete,
    ]
  );

  useEffect(() => {
    if (updateZoFileObjectsRes?.isSuccess) {
      if (!updateZoFileObjectsRes?.data) {
        toast.error('Auto tag failed. Please tag the folder');
        //do something
      } else {
        if (
          updateZoFileObjectsRes?.data?.data[0].action === 'view' ||
          updateZoFileObjectsRes?.data?.data[0]?.action === 'download'
        ) {
          const url = updateZoFileObjectsRes?.data?.data[0].presignedUrl;
          window.open(url, '_blank', 'noopener,noreferrer');
        }
        console.log('test: data: ', updateZoFileObjectsRes?.data);
      }
    }
  }, [updateZoFileObjectsRes]);

  // useEffect(() => {
  //   fetchZoFileContents(folderPrefix)
  //     .then((data) => {
  //       console.log('Raw API Data:', data);
  //       setFiles(data);
  //     })
  //     .catch((error) => setError(error.message));
  // }, [folderPrefix, setFiles]);

  useEffect(() => {
    const files: FileData[] = fileObjects
      .filter((item) => item.documentType) // remove corrupt entries
      .map((item, index) => {
        const generatedId = `${item.documentType}-${index}`;
        const userGeneratedId = !item?.id;
        return {
          id: userGeneratedId ? generatedId : item?.id, // fallback id
          name: item.name || item.documentType, // fallback name
          isDir: item.isDir,
          documentType: item.documentType, // custom key preserved4
          subType: item.subType,
          userGeneratedId: userGeneratedId,
          userGeneratedName: !item.name,
        };
      });
    setFiles(files);
  }, [fileObjects]);

  useEffect(() => {
    fetchContent({
      documentType: folderPath.documentType,
      subType: folderPath.subType,
      suffix: folderPath.suffix,
    });
    console.log('test: folderPath: ', folderPath);
  }, [folderPath]);

  useEffect(() => {
    if (fetchZoFilePrefixesRes?.isSuccess && fetchZoFilePrefixesRes?.data) {
      setFileObjects(fetchZoFilePrefixesRes?.data?.data);
    }
  }, [fetchZoFilePrefixesRes]);

  useEffect(() => {
    console.log('test: folderchain: ', folderChain2);
    console.log('test: files: ', fileObjects);
  }, [folderChain2, fileObjects]);

  return {
    files,
    fileObjects,
    folderChain,
    selectedFiles,
    addTagsDrawerOpen,
    fileActions,
    setAddTagsDrawerOpen,
    handleFileAction,
    AddTagsAction,
    UploadFileAction,
    UploadFolderAction,
    CreateFolderAction,
    loading,
    selectedTags,
    setSelectedTags,
    handleAddTags,
    documentType,
    areTagsBeingAdded,
    toastObj,
  };
};
