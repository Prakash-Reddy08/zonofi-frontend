import {
  ChonkyActions,
  ChonkyFileActionData,
  defineFileAction,
  FileArray,
  FileData,
} from 'chonky';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  embedFiles,
  getWorkspaceId,
  updateObj,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useEmbedFileMutation,
  useListZoFilePrefixesMutation,
  useUpdateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import { toast } from 'react-toastify';
import { isEmpty } from 'lodash';
import { SHARED_SVGS } from '@zonofi/shared';

interface MyCustomFileData extends FileData {
  documentType: string;
  subType?: string;
  userGeneratedName?: boolean;
  suffix?: '';
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const useZoFileManager = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const navigate = useNavigate();
  const [folderPath, setFolderPath] = useState<{
    documentType: string;
    name: string;
    subType?: string;
    suffix?: string;
  }>({
    documentType: 'drive',
    name: 'drive',
  });
  const [fileObjects, setFileObjects] = useState<FileArray<MyCustomFileData>>(
    []
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<FileData[]>([]);
  const [addTagsDrawerOpen, setAddTagsDrawerOpen] = useState<boolean>(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
  const [createFolderModalOpen, setCreateFolderModalOpen] =
    useState<boolean>(false);
  const [createFolderName, setCreateFolderName] = useState<string>('');
  const [isCreatingFolder, setIsCreatingFolder] = useState<boolean>(false);
  const [toastObj, setToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
  }>({ displayToast: false, toastMessage: '' });
  const [files, setFiles] = useState<FileArray>([]);
  const [nextToken, setNextToken] = useState<string>('');
  const [documentType, setDocumentType] = useState<string>('');
  const [subType, setSubType] = useState<string>('');
  const [fetchKnowledgeFolder, fetchKnowledgFoldereRes] =
    useListZoFilePrefixesMutation();
  const [fetchTemplateFolder, fetchTemplateFolderRes] =
    useListZoFilePrefixesMutation();
  const [fetchZoFilePrefixesReq, fetchZoFilePrefixesRes] =
    useListZoFilePrefixesMutation();
  const [loadNextFilesReq, loadNextFilesRes] = useListZoFilePrefixesMutation();
  const [createZoFileObjects] = useCreateZoFileObjectsMutation();
  const [updateZoFileObjectsReq, updateZoFileObjectsRes] =
    useUpdateZoFileObjectsMutation();
  const [embedFilesReq] = useEmbedFileMutation();

  const dummyArrayList = useMemo(
    () => [
      {
        icon: SHARED_SVGS.BookTextIcon,
        title: 'ZoAI Knowledge',
        total: 3,
        list: [],
        moreText: {
          text: 'View All Files',
          onClick: () => {
            setFolderPath({
              documentType: 'knowledge' as string,
              name: 'knowledge',
            });
          },
        },
      },
      {
        icon: SHARED_SVGS.LayoutTemplateIcon,
        title: 'PDF Templates',
        total: 5,
        list: [],
        moreText: {
          text: 'Manage All Templates',
          onClick: () => {
            navigate(`/admin/pdf-templates`);
          },
        },
      },
      {
        icon: SHARED_SVGS.PackageSearchIcon,
        title: 'Product Assets / Media',
        total: 2,
        list: [
          {
            icon: SHARED_SVGS.FolderIcon,
            title: 'Catalogue',
            onClick: () => {
              setFolderPath({
                documentType: 'products' as string,
                name: 'products',
                subType: 'catalogue',
              });
            },
          },
          {
            icon: SHARED_SVGS.FolderIcon,
            title: 'Image gallery',
            onClick: () => {
              setFolderPath({
                documentType: 'products' as string,
                suffix: 'image-gallery/',
                subType: 'catalogue',
                name: 'products',
              });
            },
          },
          // { icon: SHARED_SVGS.FolderIcon, title: '' },
        ],
        moreText: {
          text: 'View All Files',
          onClick: () => {
            setFolderPath({
              documentType: 'products' as string,
              name: 'products',
            });
          },
        },
      },
    ],
    []
  );

  const [fileMangerCards, setFileManagerCards] = useState(dummyArrayList);

  const extractS3Info = (presignedUrl: string) => {
    const url = new URL(presignedUrl);

    const hostParts = url.hostname.split('.');
    const bucket = hostParts[0];

    const key = url.pathname.startsWith('/')
      ? url.pathname.slice(1)
      : url.pathname;

    return { bucket, key };
  };
  const iconMap = {
    // html: SHARED_SVGS.htmlIcon,
    pdf: SHARED_SVGS.PdfIcon,
    // xlsx: SHARED_SVGS.ExcelIcon,
    // xls: SHARED_SVGS.ExcelIcon,
  };

  useEffect(() => {
    if (fetchKnowledgFoldereRes?.isSuccess) {
      const fetchKnowledgeFolderList =
        fetchKnowledgFoldereRes?.data?.data?.files?.slice(0, 3)?.map((each) => {
          const extension = each?.name.split('.').pop();
          return {
            icon: each?.isDir
              ? SHARED_SVGS.FolderIcon
              : (iconMap[extension] ?? SHARED_SVGS.FileNew),
            title: each?.name,
            onClick: () => {
              const suffix = each?.name?.replace(/^\/+/, '');
              const folderPath = {
                ...(suffix
                  ? { suffix: each.isDir ? suffix + '/' : suffix }
                  : {}),
                ...(each.subType ? { subType: each.subType as string } : {}),
                documentType: 'knowledge' as string,
                name: each.name,
              };
              if (each?.isDir) {
                setFolderPath(folderPath);
              } else {
                handleZoFileViewOrDownload(folderPath, 'view');
              }
            },
          };
        });
      setFileManagerCards((prev) => {
        const updated = [...prev];
        updated[0].list = fetchKnowledgeFolderList;
        updated[0].total = fetchKnowledgFoldereRes?.data?.data?.files?.length;
        return updated;
      });
    }
  }, [fetchKnowledgFoldereRes]);

  useEffect(() => {
    if (fetchTemplateFolderRes?.isSuccess) {
      const fetchTemplateFolderResList =
        fetchTemplateFolderRes?.data?.data?.files?.slice(0, 3)?.map((each) => {
          return {
            icon: SHARED_SVGS.htmlIcon,
            title: each?.name,
            onClick: () => {
              navigate(`/admin/pdf-templates`);
            },
          };
        });
      setFileManagerCards((prev) => {
        const updated = [...prev];
        updated[1].list = fetchTemplateFolderResList;
        updated[1].total = fetchTemplateFolderRes?.data?.data?.files?.length;
        return updated;
      });
    }
  }, [fetchTemplateFolderRes]);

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

  const folderChain = useMemo(() => {
    let chain = [];
    const documentType = folderPath.documentType;
    if (documentType === 'drive') {
      chain = [];
    } else {
      chain.push({
        id: documentType,
        isDir: true,
        documentType: documentType,
        name: documentType,
      });
      if (folderPath.subType) {
        chain.push({
          id: `${documentType}/${folderPath.subType}`,
          isDir: true,
          documentType: documentType,
          name: folderPath.subType,
          subType: folderPath.subType,
        });
      }
      if (folderPath.suffix) {
        const suffix = folderPath.suffix;
        let suffixId = folderPath.subType ? `${folderPath.subType}/` : '';
        const parts = suffix.replace(/\/*$/, '').split('/');
        for (const part of parts) {
          suffixId += `${suffixId.endsWith('/') ? '' : '/'}${part}`;
          chain.push({
            id: documentType + suffixId,
            suffix: suffixId,
            name: part,
            isDir: true,
            documentType: documentType,
          });
        }
      }
    }
    chain.unshift({
      id: 'drive',
      name: 'drive',
      isDir: true,
      documentType: 'drive',
    });
    return chain;
  }, [folderPath]);

  useEffect(() => {
    fetchKnowledgeFolder({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: 'knowledge',
      },
    });
    fetchTemplateFolder({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: 'templates',
      },
    });
  }, []);

  const fetchContent = useCallback(
    ({
      documentType,
      nextToken,
      suffix,
      subType,
    }: {
      documentType: string;
      nextToken?: string;
      suffix?: string;
      subType?: string;
    }) => {
      fetchZoFilePrefixesReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          documentType: documentType,
          ...(nextToken && { nextToken: nextToken }),
          ...(suffix && { suffix: suffix }),
          ...(subType && { subType: subType }),
        },
      });
    },
    []
  );

  const loadMoreFiles = (token: string) => {
    loadNextFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: folderPath.documentType,
        ...(nextToken && { nextToken: nextToken }),
        ...(folderPath.suffix && { suffix: folderPath.suffix }),
        ...(folderPath.subType && { subType: folderPath.subType }),
      },
    });
  };

  const handleUploadFolder = async () => {
    if (folderPath.documentType === 'drive') {
      alert('Cannot upload a folder in the current folder.');
      return;
    }
    const input = document.createElement('input');
    input.type = 'file';
    input.webkitdirectory = true;
    input.multiple = true;

    input.onchange = async () => {
      if (!input.files || input.files.length === 0) return;

      if (input.files.length > 1000) {
        alert(
          `Cannot upload more than 1000 files. You have selected ${input.files.length} files`
        );
        return;
      }

      const suffix = folderPath.suffix || '';

      const files = Array.from(input.files);
      let prefix = suffix.endsWith('/') ? suffix : suffix + '/';
      prefix = prefix.startsWith('/') ? prefix.slice(1) : prefix;

      const uploadReq = files.map((file) => ({
        name: file.name,
        suffix: prefix + file.webkitRelativePath.replace(/\\/g, '/'), // preserve subfolders
        type: 'file',
        ...(folderPath.subType ? { subType: folderPath.subType } : {}),
        documentType: folderPath.documentType,
      }));
      setLoading(true);

      try {
        const response = await createZoFileObjects({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            uploadReq: uploadReq,
          },
        }).unwrap();

        const urls: any = response?.data;
        const extractedObjects: embedFiles[] = [];

        await Promise.all(
          urls.map(async (urlObj: any) => {
            const file = files.find(
              (f) =>
                f.webkitRelativePath.replace(/\\/g, '/').split('/').pop() ===
                urlObj.fileName
            );
            if (!file) return;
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

        if (folderPath.documentType === 'knowledge') {
          embedFilesReq({
            params: {
              sellerWorkspaceId: workspaceId,
            },
            files: extractedObjects,
          });
        }
        console.log('All files uploaded successfully.');
        fetchContent({
          documentType: folderPath.documentType,
          suffix: folderPath.suffix,
          subType: folderPath.subType,
        });
      } catch (err) {
        toast.error('Upload failed');
      } finally {
        setLoading(false);
      }
    };

    input.click();
  };

  const handleUploadFile = async () => {
    if (folderPath.documentType === 'drive') {
      alert('Cannot upload a file in the current folder.');
      return;
    }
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

      const oversizedFiles = filesArray.filter(
        (file) => file.size > MAX_FILE_SIZE
      );

      if (oversizedFiles.length > 0) {
        alert(
          `File size limit exceeded (5MB max).\n` +
            oversizedFiles
              .map((f) => `${f.name} (${(f.size / 1024 / 1024).toFixed(2)}MB)`)
              .join('\n')
        );
        return;
      }

      const suffix = folderPath.suffix || '';

      const uploadReq = filesArray.map((file) => {
        let path = suffix.endsWith('/')
          ? suffix + file.name
          : suffix + '/' + file.name;

        path = path.startsWith('/') ? path.slice(1) : path;

        return {
          name: file.name,
          suffix: path,
          documentType: folderPath.documentType,
          ...(folderPath.subType ? { subType: folderPath.subType } : {}),
          type: 'file',
        };
      });

      setLoading(true);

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

            if (folderPath.documentType === 'knowledge') {
              embedFilesReq({
                params: {
                  sellerWorkspaceId: workspaceId,
                },
                files: extractedObjects,
              });
            }
          })
        );

        console.log('All files uploaded successfully.');
        fetchContent({
          documentType: folderPath.documentType,
          subType: folderPath.subType,
          suffix: folderPath.suffix,
        });
      } catch (err) {
        toast.error('Upload failed');
      } finally {
        setLoading(false);
      }
    };

    input.click();
  };

  const handleCreateFolderAction = () => {
    if (folderPath.documentType === 'drive') {
      alert('Cannot create a folder in the current folder.');
      return;
    }

    setCreateFolderModalOpen(true);
  };

  const closeCreateFolderModal = () => {
    setCreateFolderModalOpen(false);
    setCreateFolderName('');
  };

  const handleCreateFolder = async () => {
    const suffix = folderPath.suffix || '';
    const documentType = folderPath.documentType;

    const path = suffix
      ? suffix.endsWith('/')
        ? suffix + createFolderName + '/'
        : suffix + '/' + createFolderName + '/'
      : createFolderName + '/';

    const uploadReq = [
      {
        name: createFolderName,
        ...(documentType !== 'drive' ? { suffix: path } : {}),
        documentType:
          documentType === 'drive' ? createFolderName : documentType,
        ...(folderPath.subType ? { subType: folderPath.subType } : {}),
        type: 'folder',
      },
    ];

    setIsCreatingFolder(true);

    try {
      const response = await createZoFileObjects({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          uploadReq: uploadReq,
        },
      }).unwrap();

      if (response && response.data) {
        closeCreateFolderModal();
        fetchContent({
          documentType: folderPath.documentType,
          suffix: folderPath.suffix,
          subType: folderPath.subType,
        });
      }
    } catch (err) {
      toast.error('Folder creation failed');
    } finally {
      setIsCreatingFolder(false);
    }
  };

  const handleTagActions = async (selectedFiles?: FileData[]) => {
    if (!selectedFiles || selectedFiles.length === 0) {
      alert('Please select one or more files/folders to tag.');
      return;
    }

    setDocumentType(selectedFiles[0]?.documentType);
    setSubType(selectedFiles[0]?.subType);
    setSelectedFiles(selectedFiles);
    setToastObj({ displayToast: false, toastMessage: '' });
    setAddTagsDrawerOpen(true);
  };

  const handleDeleteAction = useCallback(
    (selectedFiles?: FileData[]) => {
      if (folderPath.documentType === 'drive') {
        alert('Cannot delete a file or folder in the current folder.');
        return;
      }
      setSelectedFiles(selectedFiles);
      setDeleteModalOpen(true);
    },
    [folderPath]
  );

  const handleCloseDeleteModal = () => {
    setDeleteModalOpen(false);
  };

  const handleAddTags = async () => {
    const updateObjs: updateObj[] = selectedFiles.map((file) => ({
      action: 'assign_tag',
      type: file.isDir ? 'folder' : 'file',
      ...(file.suffix
        ? { suffix: file.isDir ? file.file.suffix + '/' : file.suffix }
        : {}),
      ...(file.subType ? { subType: file.subType } : {}),
      documentType: file.documentType,
      tags: selectedTags,
    }));

    updateZoFileObjectsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: updateObjs,
      },
    });
  };

  const handleZoFileViewOrDownload = (file, action = 'view') => {
    if (file.isDir && action === 'download') {
      alert('Cannot download a folder.');
      return;
    }
    const payload = [
      {
        action,
        suffix: file.suffix,
        ...(file?.subType ? { subType: file?.subType } : {}),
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

  const handleZoFileDelete = async () => {
    const payload = selectedFiles.map((file) => ({
      action: 'delete',
      ...(file.suffix
        ? { suffix: file?.isDir ? file.suffix + '/' : file.suffix }
        : {}),
      ...(file.subType ? { subType: file?.subType } : {}),
      type: file.isDir ? 'folder' : 'file',
      documentType: file.documentType,
    }));

    updateZoFileObjectsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: payload,
      },
    });
  };

  const handleZoFileMove = ({
    destination,
    fileArray,
    documentType,
  }: {
    destination: string;
    fileArray: FileData | FileData[];
    documentType: string;
  }) => {
    const request = fileArray?.map((item) => {
      return {
        action: 'move',
        suffix: item?.id,
        targetPath: 'drive/' + destination,
        type: item?.isDir ? 'folder' : 'file',
        documentType: documentType,
      };
    });

    updateZoFileObjectsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: request,
      },
    });
  };

  const handleFileAction = useCallback(
    (data: ChonkyFileActionData) => {
      const { payload } = data;
      if (data.id === ChonkyActions.OpenFiles.id) {
        if (data.payload.files && data.payload.files.length !== 1) return;
        if (!data.payload.targetFile) return;

        const file = data.payload.targetFile;
        if (file.isDir) {
          const suffix = file?.suffix?.replace(/^\/+/, '');
          const folderPath = {
            ...(suffix ? { suffix: file.isDir ? suffix + '/' : suffix } : {}),
            ...(file.subType ? { subType: file.subType as string } : {}),
            documentType: file.documentType as string,
            name: file.name,
          };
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
        if (data.state.selectedFiles) {
          handleDeleteAction(data.state.selectedFiles);
        } else {
          alert('Please select a file or folder to delete.');
        }
      }

      if (data.id === ChonkyActions.EndDragNDrop.id) {
        const { destination, draggedFile, selectedFiles } = payload as {
          destination?: FileArray[0];
          draggedFile?: FileArray[0];
          selectedFiles?: FileArray[0];
        };
        if (destination?.documentType === 'drive') {
          alert('Cannot move to the target location.');
          return;
        }
        let target = `${destination?.documentType}/${
          destination?.subType ? destination?.subType + '/' : ''
        }${destination?.suffix ? destination?.suffix?.replace(/^\/+/, '') : ''}`;
        target = target.replace(/\/+$/, '');
        if (!isEmpty(selectedFiles)) {
          handleZoFileMove({
            destination: target,
            fileArray: selectedFiles,
            documentType: draggedFile?.documentType,
          });
        } else {
          handleZoFileMove({
            destination: target,
            fileArray: [draggedFile],
            documentType: draggedFile?.documentType,
          });
        }
      }

      if (data.id === UploadFileAction.id) {
        handleUploadFile();
      }
      if (data.id === UploadFolderAction.id) {
        handleUploadFolder();
      }
      if (data.id === CreateFolderAction.id) {
        handleCreateFolderAction();
      }
    },
    [
      handleUploadFile,
      handleUploadFolder,
      handleCreateFolderAction,
      handleZoFileViewOrDownload,
      handleTagActions,
      handleDeleteAction,
    ]
  );

  useEffect(() => {
    if (updateZoFileObjectsRes?.isLoading) {
      setLoading(true);
    }
    if (updateZoFileObjectsRes?.isSuccess) {
      setLoading(false);
      const action =
        updateZoFileObjectsRes?.originalArgs.body.request[0].action;
      if (!updateZoFileObjectsRes?.data?.data) {
        switch (action) {
          case 'assign_tag':
            toast.error('Tag Assigning failed');
            break;
          case 'delete':
            toast.error('Deletion Failed');
            break;
          case 'move':
            toast.error('Move Failed');
            break;
          default:
            break;
        }
      } else {
        const data = updateZoFileObjectsRes?.data?.data[0];
        switch (action) {
          case 'view':
          case 'download':
            window.open(data.presignedUrl, '_blank', 'noopener,noreferrer');
            break;
          case 'assign_tag':
            toast.success('Tag added successfully');
            setAddTagsDrawerOpen(false);
            break;
          case 'delete':
            setDeleteModalOpen(false);
            toast.success('Deleted Successfully');
            fetchContent({
              documentType: folderPath.documentType,
              suffix: folderPath.suffix,
              subType: folderPath.subType,
            });
            break;
          case 'move':
            toast.success('Moved Successfully');
            fetchContent({
              documentType: folderPath.documentType,
              suffix: folderPath.suffix,
              subType: folderPath.subType,
            });
            break;
          default:
            break;
        }
      }
    } else if (updateZoFileObjectsRes?.isError) {
      setLoading(false);
    }
  }, [updateZoFileObjectsRes]);

  useEffect(() => {
    const files: FileData[] = fileObjects
      .filter((item) => item.documentType)
      .map((item) => {
        const generatedId = `${item.documentType}${
          item?.subType ? '/' + item?.subType : ''
        }${item?.suffix ? '/' + item?.suffix : ''}`;
        const id = item?.id ? item.id.replace(/\/$/, '') : '';
        return {
          id: id ? id : generatedId,
          name: item.name || item.documentType,
          isDir: item.isDir,
          documentType: item.documentType,
          subType: item.subType,
          userGeneratedName: !item.name,
          ...(id ? { suffix: id } : {}),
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
  }, [folderPath]);

  useEffect(() => {
    if (fetchZoFilePrefixesRes?.isSuccess && fetchZoFilePrefixesRes?.data) {
      setFileObjects(fetchZoFilePrefixesRes?.data?.data?.files ?? []);
      setNextToken(fetchZoFilePrefixesRes?.data?.data?.nextToken);
    }
  }, [fetchZoFilePrefixesRes]);

  useEffect(() => {
    if (loadNextFilesRes?.isSuccess && loadNextFilesRes?.data) {
      setFileObjects((prev) => [
        ...prev,
        ...(loadNextFilesRes?.data?.data?.files ?? []),
      ]);
      setNextToken(loadNextFilesRes?.data?.data?.nextToken);
    }
  }, [loadNextFilesRes]);

  return {
    files,
    fileObjects,
    folderChain,
    folderPath,
    selectedFiles,
    addTagsDrawerOpen,
    fileActions,
    setAddTagsDrawerOpen,
    handleFileAction,
    deleteModalOpen,
    handleCloseDeleteModal,
    createFolderModalOpen,
    createFolderName,
    setCreateFolderName,
    closeCreateFolderModal,
    handleCreateFolder,
    isCreatingFolder,
    handleZoFileDelete,
    AddTagsAction,
    UploadFileAction,
    UploadFolderAction,
    CreateFolderAction,
    loading:
      fetchZoFilePrefixesRes?.isLoading ||
      loading ||
      loadNextFilesRes?.isLoading,
    selectedTags,
    setSelectedTags,
    handleAddTags,
    documentType,
    subType,
    areTagsBeingAdded: updateZoFileObjectsRes?.isLoading,
    toastObj,
    loadMoreFiles,
    nextToken,
    fileMangerCards,
  };
};
