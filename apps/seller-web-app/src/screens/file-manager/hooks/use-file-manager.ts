import {
  FileObject,
  FileType,
  FolderPath,
  getWorkspaceId,
  useAppSelector,
  useListZoFilePrefixesMutation,
} from '@zonofi/seller-rtk-store';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useFileManagerCRUD } from './use-file-manager-crud';
import { useFileDrag } from './use-file-drag';

interface FileWithPath {
  file: File;
  relativePath: string;
}

// interface FileAction {
//   location: string;
//   fileOperation: FileOperationsEnum;
//   items: FileObject[];
// }

export const useZoFileManager = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const listRef = useRef<HTMLDivElement | null>(null);
  // const selectedIdsRef = useRef<FileObject[]>([]);
  // const fileActionsRef = useRef<FileAction>({
  //   location: '',
  //   fileOperation: null,
  //   items: [],
  // });
  const [folderPath, setFolderPath] = useState<FolderPath>({
    id: 'drive',
    documentType: 'drive',
    name: 'drive',
  });
  const [baseFolderPath, setBaseFolderPath] = useState<FileObject>({
    documentType: 'drive',
    id: 'drive/',
    name: 'drive',
    type: 'folder',
  });
  const [breadCrumbs, setBreadCrumbs] = useState<FileObject[]>([
    { id: 'drive', type: 'folder', documentType: 'drive', name: 'drive' },
  ]);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [isFileUploading, setIsFileUploading] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectedItems, setSelectedItems] = useState<FileObject[]>([]);
  // const [fileActions, setFileActions] = useState<FileAction>({
  //   location: '',
  //   fileOperation: null,
  //   items: [],
  // });
  const [lastSelectedIndex, setLastSelectedIndex] = useState<number | null>(
    null
  );
  const [foldersContent, setFoldersContent] = useState<FileObject[]>([]);
  const [baseFoldersContent, setBaseFoldersContent] = useState<FileObject[]>(
    []
  );
  const [nextToken, setNextToken] = useState<string>('');
  const [addTagsDrawerOpen, setAddTagsDrawerOpen] = useState<boolean>(false);
  const [fetchZoFilePrefixesReq, fetchZoFilePrefixesRes] =
    useListZoFilePrefixesMutation();
  const [fetchBaseFilePrefixesReq, fetchBaseFilePrefixesRes] =
    useListZoFilePrefixesMutation();
  const [loadMoreFilesReq, loadMoreFilesRes] = useListZoFilePrefixesMutation();

  const folderPrefix = useMemo(() => folderPath.id, [folderPath]);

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

  const handleLoadMore = () => {
    loadMoreFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: folderPath.documentType,
        ...(nextToken ? { nextToken: nextToken } : {}),
        ...(folderPath.subType ? { subType: folderPath.subType } : {}),
        ...(folderPath.suffix ? { suffix: folderPath.suffix } : {}),
      },
    });
  };

  const {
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
    isCreatingFolder,
    setCreateFolderOpen,
    setFolderName,
    toastObj,
    uploadFiles,
    totalUploadProgress,
  } = useFileManagerCRUD({
    fetchFolderContents: fetchFolderContents,
    folderPath: folderPath,
  });

  const {
    handleDragItem,
    handleDragItemEnd,
    handleDragItemOver,
    handleDropItem,
  } = useFileDrag({ handleMoveFile: handleMoveFile });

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
      setFolderPath({
        documentType,
        id,
        name,
        subType,
        suffix,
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
    const id = folderPath.id;
    const prefix = id.endsWith('/') ? id : id + '/';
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

  const handleOpenAddTags = () => {
    setAddTagsDrawerOpen(true);
  };

  const onPopupOpen = () => {
    setCreateFolderOpen(true);
  };

  const onPopupClose = () => {
    setFolderName('');
    setCreateFolderOpen(false);
  };

  // //keyboard actions
  // useEffect(() => {
  //   const handleKeyDown = (e: KeyboardEvent) => {
  //     const isCtrl = e.ctrlKey || e.metaKey;
  //     if (isCtrl && e.key.toLowerCase() === 'a') {
  //       e.preventDefault();
  //       const allIds = foldersContent.map((item) => item?.id);
  //       setSelectedIds(new Set(allIds));
  //       const allItems = foldersContent.map((item) => {
  //         return {
  //           documentType: item?.documentType,
  //           id: item?.id,
  //           name: item?.name,
  //           ...(item?.subType ? { subType: item?.subType } : {}),
  //           ...(item?.suffix ? { suffix: item?.suffix } : {}),
  //           type: item?.type,
  //         };
  //       });
  //       setSelectedItems(allItems);
  //     } else if (isCtrl && e.key.toLowerCase() === 'x') {
  //       e.preventDefault();
  //       // handleCutFiles();
  //     } else if (isCtrl && e.key.toLowerCase() === 'c') {
  //       e.preventDefault();
  //       // handleCopyFiles();
  //     } else if (isCtrl && e.key.toLowerCase() === 'v') {
  //       e.preventDefault();
  //       // const operation = fileActionsRef.current.fileOperation;
  //       // const request = fileActionsRef.current.items.map((item) => ({
  //       //   action: operation,
  //       //   type: item?.type,
  //       //   path: item?.id,
  //       //   target: folderPath,
  //       // }));
  //       // handlePasteFiles();
  //     }

  //     if (e.key === 'Delete') {
  //       e.preventDefault();
  //       if (!isEmpty(selectedItems)) handleDelete(selectedItems?.[0]);
  //     }

  //     if (e.key === 'Escape') {
  //       setSelectedIds(new Set());
  //       setSelectedItems([]);
  //     }
  //   };

  //   window.addEventListener('keydown', handleKeyDown);
  //   return () => window.removeEventListener('keydown', handleKeyDown);
  // }, [fileActionsRef, folderPath, foldersContent, selectedItems]);

  // useEffect(() => {
  //   selectedIdsRef.current = selectedItems;
  // }, [selectedItems]);

  // useEffect(() => {
  //   fileActionsRef.current = fileActions;
  // }, [fileActions]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (listRef.current && !listRef.current.contains(e.target as Node)) {
        setSelectedIds(new Set());
        setSelectedItems([]);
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
      const data = fetchBaseFilePrefixesRes?.data?.data?.files || [];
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
      }
    }
  }, [fetchBaseFilePrefixesRes]);

  useEffect(() => {
    if (fetchZoFilePrefixesRes?.isSuccess) {
      const data = fetchZoFilePrefixesRes?.data?.data?.files || [];
      setNextToken(fetchZoFilePrefixesRes?.data?.data?.nextToken);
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
    const data = loadMoreFilesRes?.data?.data?.files || [];
    setNextToken(loadMoreFilesRes?.data?.data?.nextToken);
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
      setFoldersContent((prev) => [...foldersContent, ...folders, ...files]);
    }
  }, [loadMoreFilesRes]);

  useEffect(() => {
    console.log('test: baseFolderPath: ', baseFolderPath);
    console.log('test: folderContent: ', foldersContent);
    console.log('test: folderPath: ', folderPath);
    console.log('test: folderPrefix: ', folderPrefix);
    console.log('test: selectedIds: ', selectedIds);
    console.log('test: selectedItems: ', selectedItems);
  }, [
    baseFolderPath,
    foldersContent,
    folderPath,
    folderPrefix,
    selectedIds,
    selectedItems,
  ]);

  return {
    addTagsDrawerOpen,
    areFilesBeingUploaded,
    baseFoldersContent,
    baseFolderPath,
    breadCrumbs,
    createFolderOpen,
    dragActive,
    folderName,
    folderPath,
    foldersContent,
    handleCreateFolder,
    handleCrumbClick,
    handleDelete,
    handleDownloadFile,
    handleDragItem,
    handleDragItemEnd,
    handleDragItemOver,
    handleDropItem,
    handleFolderClick,
    handleItemClick,
    handleLoadMore,
    handleOpenAddTags,
    handleUploadFile,
    handleUploadFolder,
    handleViewFile,
    isBaseLoading: fetchBaseFilePrefixesRes?.isLoading,
    isCreatingFolder,
    isDataLoading:
      fetchZoFilePrefixesRes?.isLoading ||
      fetchBaseFilePrefixesRes?.isLoading ||
      fetchBaseFilePrefixesRes?.isUninitialized,
    isFileUploading,
    isLoadingMore: loadMoreFilesRes?.isLoading,
    listRef,
    nextToken,
    onDragLeave,
    onDragOver,
    onDropFiles,
    onPopupClose,
    onPopupOpen,
    selectedIds,
    setAddTagsDrawerOpen,
    setBaseFolderPath,
    setBreadCrumbs,
    setCreateFolderOpen,
    setDragActive,
    setFolderName,
    setFolderPath,
    toastObj,
    totalUploadProgress,
  };
};
