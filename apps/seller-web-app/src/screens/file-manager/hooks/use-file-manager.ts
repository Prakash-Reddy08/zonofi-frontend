import {
  FileObject,
  FileType,
  FolderPath,
  getConfigByTableKey,
  getWorkspaceId,
  updateObj,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useListZoFilePrefixesMutation,
  useUpdateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useCallback, useEffect, useRef, useState } from 'react';

interface FileWithPath {
  file: File;
  relativePath: string;
}

enum FileOperationsEnum {
  RENAME = 'rename',
  ASSIGN_TAG = 'assign_tag',
  MOVE = 'move',
  COPY = 'copy',
  DELETE = 'delete',
  DOWNLOAD = 'download',
  VIEW = 'view',
}

type SelectedItem = { id: string; type: string };

interface FileAction {
  location: string;
  fileOperation: FileOperationsEnum;
  items: SelectedItem[];
}

export const useZoFileManager = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const listRef = useRef<HTMLDivElement | null>(null);
  const selectedIdsRef = useRef<SelectedItem[]>([]);
  const fileActionsRef = useRef<FileAction>({
    location: '',
    fileOperation: null,
    items: [],
  });
  const [folderPath, setFolderPath] = useState<FolderPath>({
    id: 'drive',
    documentType: 'drive',
    name: 'drive',
  });
  const [baseFolderPath, setBaseFolderPath] = useState<FileObject>({
    documentType: 'drive',
    id: 'drive',
    name: 'drive',
    type: 'folder',
  });
  const [breadCrumbs, setBreadCrumbs] = useState<FileObject[]>([
    { id: 'drive', type: 'folder', documentType: 'drive', name: 'drive' },
  ]);
  const [createFolderOpen, setCreateFolderOpen] = useState<boolean>(false);
  const [folderName, setFolderName] = useState<string>('');
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [isFileUploading, setIsFileUploading] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectedItems, setSelectedItems] = useState<FileObject[]>([]);
  const [fileActions, setFileActions] = useState<FileAction>({
    location: '',
    fileOperation: null,
    items: [],
  });
  const [lastSelectedIndex, setLastSelectedIndex] = useState<number | null>(
    null
  );
  const [uploadType, setUploadType] = useState<'File' | 'Folder'>('File');
  const [foldersContent, setFoldersContent] = useState<FileObject[]>([]);
  const [baseFoldersContent, setBaseFoldersContent] = useState<FileObject[]>(
    []
  );
  const [toastObj, setToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
  }>({ displayToast: false, toastMessage: '' });
  const [addTagsDrawerOpen, setAddTagsDrawerOpen] = useState<boolean>(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [fetchZoFilePrefixesReq, fetchZoFilePrefixesRes] =
    useListZoFilePrefixesMutation();
  const [fetchBaseFilePrefixesReq, fetchBaseFilePrefixesRes] =
    useListZoFilePrefixesMutation();
  const [createZoFileObjects] = useCreateZoFileObjectsMutation();
  const [createZoFolderReq, createZoFolderRes] =
    useCreateZoFileObjectsMutation();
  const [updateZoFileObjectsReq, updateZoFileObjectsRes] =
    useUpdateZoFileObjectsMutation();
  const columnConfig = useAppSelector(getConfigByTableKey('fileManagerConfig'));
  const columns = useReactTableCell(columnConfig);

  const folderPrefix = '';

  const fetchFolderContents = useCallback(
    ({ id, documentType, subType, type, name, suffix }: FileObject) => {
      const suffixDup = suffix?.endsWith('/') ? suffix : suffix + '/';
      fetchZoFilePrefixesReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          ...(suffix ? { suffix: suffixDup } : {}),
          ...(subType ? { subType: subType } : {}),
          documentType: documentType,
        },
      });
    },
    [fetchZoFilePrefixesReq, workspaceId]
  );

  const handleItemClick = (
    e: React.MouseEvent,
    clickedIndex: number,
    clickedId: string
  ) => {
    const isCtrl = e.metaKey || e.ctrlKey;
    const isShift = e.shiftKey;

    setSelectedIds((prevSelected) => {
      const newSelected = new Set(prevSelected);
      if (isShift && lastSelectedIndex !== null) {
        const start = Math.min(lastSelectedIndex, clickedIndex);
        const end = Math.max(lastSelectedIndex, clickedIndex);
        const rangeIds = foldersContent
          .slice(start, end + 1)
          .map((item) => item.id);
        rangeIds.forEach((id) => newSelected.add(id));
      } else if (isCtrl) {
        newSelected.has(clickedId)
          ? newSelected.delete(clickedId)
          : newSelected.add(clickedId);
        setLastSelectedIndex(clickedIndex);
      } else {
        newSelected.clear();
        newSelected.add(clickedId);
        setLastSelectedIndex(clickedIndex);
      }

      return newSelected;
    });

    setSelectedItems((prev) => {
      const newSelected: FileObject[] = [...prev];

      const isItemSelected = ({
        id,
        type,
      }: {
        id: string;
        type: 'folder' | 'file';
      }) => newSelected.some((item) => item.id === id && item.type === type);

      const addItem = ({
        name,
        id,
        documentType,
        subType,
        suffix,
        type,
      }: FileObject) => {
        if (!isItemSelected({ id, type })) {
          newSelected.push({ documentType, id, name, subType, suffix, type });
        }
      };

      const removeItem = (id: string, type: string) => {
        const index = newSelected.findIndex(
          (item) => item.id === id && item.type === type
        );
        if (index !== -1) newSelected.splice(index, 1);
      };

      if (isShift && lastSelectedIndex !== null) {
        const start = Math.min(lastSelectedIndex, clickedIndex);
        const end = Math.max(lastSelectedIndex, clickedIndex);
        const rangeItems = foldersContent.slice(start, end + 1);
        rangeItems.forEach(
          ({ documentType, id, name, subType, suffix, type }) => {
            addItem({ documentType, id, name, subType, suffix, type });
          }
        );
      } else if (isCtrl) {
        const { documentType, id, name, subType, suffix, type } =
          foldersContent[clickedIndex];
        isItemSelected({ id, type })
          ? removeItem(id, type)
          : addItem({ documentType, id, name, subType, suffix, type });
        setLastSelectedIndex(clickedIndex);
      } else {
        const { documentType, id, name, subType, suffix, type } =
          foldersContent[clickedIndex];
        newSelected.length = 0;
        newSelected.push({ documentType, id, name, subType, suffix, type });
        setLastSelectedIndex(clickedIndex);
      }

      return newSelected;
    });
  };

  const handleFolderClick = useCallback(
    ({ name, id, documentType, subType, suffix }: FileObject) => {
      setBreadCrumbs((prev) => {
        const exists = prev.find((b) => b.id === id);
        if (exists) return prev;
        return [
          ...prev,
          {
            name: name,
            id: id,
            type: 'folder',
            documentType: documentType,
            ...(subType ? { subType: subType } : {}),
            ...(suffix ? { suffix: suffix } : {}),
          },
        ];
      });
      fetchFolderContents({
        documentType,
        id,
        name,
        type: 'folder',
        subType,
        suffix,
      });
    },
    [setBreadCrumbs, fetchFolderContents]
  );

  const handleCrumbClick = (index: number) => {
    const newBreadCrumbs = breadCrumbs.slice(0, index + 1);
    setBreadCrumbs(newBreadCrumbs);
    setFolderPath(newBreadCrumbs[index]);
    fetchFolderContents(newBreadCrumbs[index]);
  };

  const handleCreateFolder = () => {
    createZoFolderReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        uploadReq: [
          {
            name: folderName,
            documentType: folderPath.documentType,
            ...(folderPath.suffix ? { suffix: folderPath.suffix } : {}),
            ...(folderPath.subType ? { subType: folderPath.subType } : {}),
            type: 'folder',
          },
        ],
      },
    });
  };

  const handleAddTags = () => {
    const updateObjs: updateObj[] = selectedItems.map((file) => ({
      action: 'assign_tag',
      type: file.type,
      path: file.id.startsWith('/') ? file.id.slice(1) : file.id,
      documentType: folderPath.documentType,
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

  const handleOpenAddTags = () => {
    setAddTagsDrawerOpen(true);
  };

  const handleCloseAddTags = () => {
    setAddTagsDrawerOpen(false);
    setSelectedTags([]);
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

  const handleDownloadFile = (id: string) => {
    const payload = [
      {
        action: FileOperationsEnum.DOWNLOAD,
        suffix: id,
        documentType: folderPath.documentType,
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

  const handleDelete = ({
    name,
    id,
    documentType,
    subType,
    suffix,
    type,
  }: FileObject) => {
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
  };

  const uploadFiles = async (
    files: File[],
    prefix: string,
    getPath?: (file: File) => string
  ) => {
    const uploadReq = files.map((file) => ({
      name: file.name,
      suffix: getPath ? getPath(file) : prefix + file.name,
      documentType: folderPath.documentType,
      type: 'file',
    }));

    try {
      const response = await createZoFileObjects({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          uploadReq: uploadReq,
        },
      }).unwrap();

      const urls = response?.data;

      await Promise.all(
        urls.map(async (urlObj: any) => {
          const file = files.find((f) => {
            if (getPath) {
              return getPath(f).endsWith(urlObj.fileName);
            } else {
              return f.name === urlObj.fileName;
            }
          });
          if (!file) return;

          const uploadResponse = await fetch(urlObj.presignedUrl, {
            method: 'PUT',
            body: file,
            headers: { 'Content-Type': file.type },
          });

          if (!uploadResponse.ok)
            throw new Error(`Upload failed for ${file.name}`);
        })
      );

      setIsFileUploading(false);
      setDragActive(false);
      setToastObj({ toastMessage: 'Upload Successful', displayToast: true });

      fetchZoFilePrefixesReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          documentType: folderPath.documentType,
        },
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleUploadFile = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    setUploadType('File');

    input.onchange = () => {
      if (!input.files || input.files.length === 0) return;
      const files = Array.from(input.files);
      const prefix = folderPrefix.endsWith('/')
        ? folderPrefix
        : folderPrefix + '/';
      uploadFiles(files, prefix);
    };

    input.click();
  };

  const handleUploadFolder = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.webkitdirectory = true;
    input.multiple = true;
    setUploadType('Folder');

    input.onchange = () => {
      if (!input.files || input.files.length === 0) return;
      const files = Array.from(input.files);
      const prefix = folderPrefix.endsWith('/')
        ? folderPrefix
        : folderPrefix + '/';

      uploadFiles(
        files,
        prefix,
        (file) => prefix + file.webkitRelativePath.replace(/\\/g, '/')
      );
    };

    input.click();
  };

  const handleCopyFiles = () => {
    setFileActions({
      location: folderPrefix,
      fileOperation: FileOperationsEnum.COPY,
      items: selectedIdsRef.current,
    });
  };

  const handleCutFiles = () => {
    setFileActions({
      location: folderPrefix,
      fileOperation: FileOperationsEnum.MOVE,
      items: selectedIdsRef.current,
    });
  };

  const handlePasteFiles = () => {
    const operation = fileActionsRef.current.fileOperation;
    const request = fileActionsRef.current.items.map((item) => ({
      action: operation,
      type: item?.type,
      suffix: item?.id,
      documentType: folderPath.documentType,
      target: folderPrefix,
    }));
    if (fileActionsRef.current.location !== folderPrefix) {
      updateZoFileObjectsReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          request: request,
        },
      });
    }
  };

  const readEntriesRecursively = async (
    entry: any,
    path: string
  ): Promise<FileWithPath[]> => {
    const filesWithPath: FileWithPath[] = [];

    if (entry.isFile) {
      return new Promise((resolve) => {
        entry.file((file: File) => {
          filesWithPath.push({ file, relativePath: path });
          resolve(filesWithPath);
        });
      });
    } else if (entry.isDirectory) {
      return new Promise((resolve) => {
        const reader = entry.createReader();
        reader.readEntries(async (entries: any[]) => {
          for (const ent of entries) {
            const childFiles = await readEntriesRecursively(
              ent,
              `${path}/${ent.name}`
            );
            filesWithPath.push(...childFiles);
          }
          resolve(filesWithPath);
        });
      });
    }

    return filesWithPath;
  };

  const onDropFiles = async (e: React.DragEvent<HTMLDivElement>) => {
    setIsFileUploading(true);
    e.preventDefault();
    e.stopPropagation();

    const items = Array.from(e.dataTransfer.items);
    const prefix = folderPrefix.endsWith('/')
      ? folderPrefix
      : folderPrefix + '/';

    let allFiles: FileWithPath[] = [];

    for (const item of items) {
      const entry = item.webkitGetAsEntry?.();
      if (entry) {
        const entryFiles = await readEntriesRecursively(entry, entry.name);
        allFiles = allFiles.concat(entryFiles);
      }
    }

    // Now call uploadFiles with custom mapper
    const files = allFiles.map((fwp) => fwp.file);
    await uploadFiles(files, prefix, (file) => {
      const match = allFiles.find((fwp) => fwp.file === file);
      return prefix + (match?.relativePath || file.name).replace(/\\/g, '/');
    });
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const onPopupOpen = () => {
    setCreateFolderOpen(true);
  };

  const onPopupClose = () => {
    setFolderName('');
    setCreateFolderOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCtrl = e.ctrlKey || e.metaKey;
      if (isCtrl && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        const allIds = foldersContent.map((item) => item?.id);
        setSelectedIds(new Set(allIds));
        const allItems = foldersContent.map((item) => {
          return {
            documentType: item?.documentType,
            id: item?.id,
            name: item?.name,
            ...(item?.subType ? { subType: item?.subType } : {}),
            ...(item?.suffix ? { suffix: item?.suffix } : {}),
            type: item?.type,
          };
        });
        setSelectedItems(allItems);
      } else if (isCtrl && e.key.toLowerCase() === 'x') {
        e.preventDefault();
        handleCutFiles();
      } else if (isCtrl && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        handleCopyFiles();
      } else if (isCtrl && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        const operation = fileActionsRef.current.fileOperation;
        const request = fileActionsRef.current.items.map((item) => ({
          action: operation,
          type: item?.type,
          path: item?.id,
          target: folderPrefix,
        }));
        handlePasteFiles();
      }

      if (e.key === 'Delete') {
        e.preventDefault();
        handleDelete(selectedItems[0]);
      }

      if (e.key === 'Escape') {
        setSelectedIds(new Set());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [folderPrefix, foldersContent]);

  useEffect(() => {
    selectedIdsRef.current = selectedItems;
  }, [selectedItems]);

  useEffect(() => {
    fileActionsRef.current = fileActions;
  }, [fileActions]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (listRef.current && !listRef.current.contains(e.target as Node)) {
        setSelectedIds(new Set());
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    fetchBaseFilePrefixesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: 'drive',
      },
    });
    fetchZoFilePrefixesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: 'drive',
      },
    });
  }, []);

  useEffect(() => {
    if (fetchBaseFilePrefixesRes?.isSuccess) {
      const data = fetchBaseFilePrefixesRes?.data?.data || [];
      if (data) {
        const folders =
          data
            ?.filter((item) => item?.isDir)
            ?.map((item) => {
              const id =
                (item?.documentType ? item?.documentType + '/' : '') +
                (item?.subType ? item?.subType + '/' : '') +
                (item?.id ? item?.id : '');
              return {
                id: id,
                name: item?.name,
                documentType: item?.documentType,
                subType: item?.subType,
                suffix: item?.id,
                type: (item?.isDir ? 'folder' : 'file') as FileType,
              };
            }) || [];
        const files = data
          ?.filter((item) => !item?.isDir)
          ?.map((item) => {
            const id =
              (item?.documentType ? item?.documentType + '/' : '') +
              (item?.subType ? item?.subType + '/' : '') +
              (item?.id ? item?.id : '');
            return {
              id: id,
              name: item?.name,
              documentType: item?.documentType,
              subType: item?.subType,
              suffix: item?.id,
              type: (item?.isDir ? 'folder' : 'file') as FileType,
            };
          });
        setFoldersContent([...folders, ...files]);
        setBaseFoldersContent([...folders]);
        const { id, documentType, name } = folders[0];
        if (baseFolderPath?.id !== 'drive/') {
          setBaseFolderPath({
            id: id,
            documentType: documentType,
            name: name,
            type: 'folder',
          });
          setBreadCrumbs([{ id, documentType, name, type: 'folder' }]);
        }
      }
    }
  }, [fetchBaseFilePrefixesRes]);

  useEffect(() => {
    if (fetchZoFilePrefixesRes?.isSuccess) {
      const data = fetchZoFilePrefixesRes?.data?.data || [];
      if (data) {
        const folders =
          data
            ?.filter((item) => item?.isDir)
            ?.map((item) => {
              const id =
                (item?.documentType ? item?.documentType + '/' : '') +
                (item?.subType ? item?.subType + '/' : '') +
                (item?.id ? item?.id : '');
              return {
                id: id,
                name: item?.name,
                documentType: item?.documentType,
                subType: item?.subType,
                suffix: item?.id,
                type: (item?.isDir ? 'folder' : 'file') as FileType,
              };
            }) || [];
        const files = data
          ?.filter((item) => !item?.isDir)
          ?.map((item) => {
            const id =
              (item?.documentType ? item?.documentType + '/' : '') +
              (item?.subType ? item?.subType + '/' : '') +
              (item?.id ? item?.id : '');
            return {
              id: id,
              name: item?.name,
              documentType: item?.documentType,
              subType: item?.subType,
              suffix: item?.id,
              type: (item?.isDir ? 'folder' : 'file') as FileType,
            };
          });
        setFoldersContent([...folders, ...files]);
      }
    }
  }, [fetchZoFilePrefixesRes]);

  useEffect(() => {
    if (createZoFolderRes?.isSuccess) {
      setCreateFolderOpen(false);
      setFolderName('');
      fetchZoFilePrefixesReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          documentType: folderPath.documentType,
        },
      });
    }
  }, [createZoFolderRes]);

  useEffect(() => {
    if (updateZoFileObjectsRes?.isSuccess) {
      const action =
        updateZoFileObjectsRes?.originalArgs?.body?.request[0]?.action;
      if (action === FileOperationsEnum.ASSIGN_TAG) {
        handleCloseAddTags();
      } else if (
        action === FileOperationsEnum.VIEW ||
        action === FileOperationsEnum.DOWNLOAD
      ) {
        const url = updateZoFileObjectsRes?.data?.data[0]?.presignedUrl; //somehow this definition is incorrect need to discuss
        if (url) {
          window.open(url, '_blank', 'noopener,noreferrer');
        } else {
          //do something
        }
      } else if (action === FileOperationsEnum.DELETE) {
        fetchZoFilePrefixesReq({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            ...(folderPath.suffix ? { suffix: folderPath.suffix } : {}),
            documentType: folderPath.documentType,
          },
        });
      } else if (
        action === FileOperationsEnum.COPY ||
        action === FileOperationsEnum.MOVE
      ) {
        fetchZoFilePrefixesReq({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            documentType: folderPath.documentType,
          },
        });
      }
    } else if (updateZoFileObjectsRes?.isError) {
      const action =
        updateZoFileObjectsRes?.originalArgs?.body?.request[0]?.action;
      if (action === FileOperationsEnum.ASSIGN_TAG) {
        //do something
      } else if (action === FileOperationsEnum.VIEW) {
        //do something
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

  useEffect(() => {
    console.log('test: baseFolderPath: ', baseFolderPath);
    console.log('test: folderContent: ', foldersContent);
    console.log('test: fileActions: ', fileActions);
    console.log('test: folderPath: ', folderPath);
    console.log('test: folderPrefix: ', folderPrefix);
    console.log('test: selectedIds: ', selectedIds);
    console.log('test: selectedItems: ', selectedItems);
  }, [
    baseFolderPath,
    foldersContent,
    folderPath,
    folderPrefix,
    fileActions,
    selectedIds,
    selectedItems,
  ]);

  return {
    addTagsApiLoading: false,
    addTagsDrawerOpen,
    baseFoldersContent,
    baseFolderPath,
    breadCrumbs,
    columns,
    createFolderOpen,
    dragActive,
    folderName,
    folderPath,
    folderPrefix,
    foldersContent,
    handleAddTags,
    handleCloseAddTags,
    handleCreateFolder,
    handleCrumbClick,
    handleDelete,
    handleDownloadFile,
    handleFolderClick,
    handleItemClick,
    handleOpenAddTags,
    handleUploadFile,
    handleUploadFolder,
    handleViewFile,
    isBaseLoading: fetchBaseFilePrefixesRes?.isLoading,
    isCreatingFolder: createZoFolderRes?.isLoading,
    isDataLoading:
      fetchZoFilePrefixesRes?.isLoading ||
      fetchBaseFilePrefixesRes?.isLoading ||
      fetchBaseFilePrefixesRes?.isUninitialized,
    isFileUploading,
    listRef,
    onDragLeave,
    onDragOver,
    onDropFiles,
    onPopupClose,
    onPopupOpen,
    selectedIds,
    selectedTags,
    setAddTagsDrawerOpen,
    setBaseFolderPath,
    setBreadCrumbs,
    setCreateFolderOpen,
    setDragActive,
    setFolderName,
    setFolderPath,
    setSelectedTags,
    toastObj,
    uploadType,
  };
};
