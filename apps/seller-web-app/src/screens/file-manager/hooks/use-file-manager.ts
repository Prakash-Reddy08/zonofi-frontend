import {
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useListZoFilePrefixesMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { useCallback, useEffect, useRef, useState } from 'react';

interface FileWithPath {
  file: File;
  relativePath: string;
}

interface FileStructure {
  id: string;
  name: string;
  isDir: boolean;
}

export const useZoFileManager = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [folderPrefix, setFolderPrefix] = useState<string>('drive/');
  const [baseFolderPrefix, setBaseFolderPrefix] = useState<string>('drive/');
  const [breadCrumbs, setBreadCrumbs] = useState<
    { name: string; path: string }[]
  >([{ path: 'drive/', name: 'Home' }]);
  const [createFolderOpen, setCreateFolderOpen] = useState<boolean>(false);
  const [folderName, setFolderName] = useState<string>('');
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [isFileUploading, setIsFileUploading] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [lastSelectedIndex, setLastSelectedIndex] = useState<number | null>(
    null
  );
  const [uploadType, setUploadType] = useState<'File' | 'Folder'>('File');
  const [foldersContent, setFoldersContent] = useState<FileStructure[]>([]);
  const [toastObj, setToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
  }>({ displayToast: false, toastMessage: '' });
  const [fetchZoFilePrefixesReq, fetchZoFilePrefixesRes] =
    useListZoFilePrefixesMutation();
  const [fetchBaseFilePrefixesReq, fetchBaseFilePrefixesRes] =
    useListZoFilePrefixesMutation();
  const [createZoFileObjects] = useCreateZoFileObjectsMutation();
  const [createZoFolderReq, createZoFolderRes] =
    useCreateZoFileObjectsMutation();
  const columnConfig = useAppSelector(getConfigByTableKey('fileManagerConfig'));
  const columns = useReactTableCell(columnConfig);

  const fetchFolderContents = (prefix: string) => {
    if (prefix !== folderPrefix) {
      fetchZoFilePrefixesReq({
        workspaceId: workspaceId,
        prefix: prefix,
      });
    }
  };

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
  };

  const handleFolderClick = useCallback(
    (name: string, id: string) => {
      setBreadCrumbs((prev) => {
        const exists = prev.find((b) => b.path === id);
        if (exists) return prev;
        return [...prev, { name: name, path: id }];
      });
      fetchFolderContents(id);
    },
    [folderPrefix, baseFolderPrefix]
  );

  const handleCrumbClick = (index: number) => {
    const newBreadCrumbs = breadCrumbs.slice(0, index + 1);
    setBreadCrumbs(newBreadCrumbs);
    setFolderPrefix(newBreadCrumbs[index].path);
    fetchFolderContents(newBreadCrumbs[index].path);
  };

  const handleCreateFolder = () => {
    const path = folderPrefix.endsWith('/')
      ? folderPrefix + folderName + '/'
      : folderPrefix + '/' + folderName + '/';
    createZoFolderReq({
      workspaceId: workspaceId,
      uploadReq: [
        {
          name: folderName,
          path: path,
          type: 'folder',
        },
      ],
    });
  };

  const uploadFiles = async (
    files: File[],
    prefix: string,
    getPath?: (file: File) => string
  ) => {
    const uploadReq = files.map((file) => ({
      name: file.name,
      path: getPath ? getPath(file) : prefix + file.name,
      type: 'file',
    }));

    try {
      const response = await createZoFileObjects({
        workspaceId,
        uploadReq,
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
        workspaceId: workspaceId,
        prefix: folderPrefix,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleUploadFile = async () => {
    const input = document.createElement('input');
    input.type = 'file';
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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        const allIds = foldersContent.map((item) => item?.id);
        setSelectedIds(new Set(allIds));
      }

      if (e.key === 'Escape') {
        setSelectedIds(new Set());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [foldersContent]);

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
    fetchBaseFilePrefixesReq({ workspaceId, prefix: folderPrefix });
    fetchZoFilePrefixesReq({ workspaceId, prefix: folderPrefix });
  }, []);

  useEffect(() => {
    if (fetchBaseFilePrefixesRes?.isSuccess) {
      const data = fetchBaseFilePrefixesRes?.data?.data || [];
      if (data) {
        const content =
          data?.map((item) => ({
            id: item?.id,
            name: item?.name,
            isDir: item?.isDir,
          })) || [];
        setFoldersContent(content);
        const id = data[0]?.id;
        const prefix = `${id.replace(/^\/+|\/+$/g, '')}/`;
        if (baseFolderPrefix !== 'drive/') {
          setBaseFolderPrefix(id);
          setFolderPrefix(id);
          setBreadCrumbs([{ name: data[0].name, path: prefix }]);
          fetchZoFilePrefixesReq({ workspaceId, prefix });
        }
      }
    }
  }, [fetchBaseFilePrefixesRes]);

  useEffect(() => {
    if (fetchZoFilePrefixesRes?.isSuccess) {
      const data = fetchZoFilePrefixesRes?.data?.data || [];
      if (data) {
        const content =
          data?.map((item) => ({
            id: item?.id,
            name: item?.name,
            isDir: item?.isDir,
          })) || [];
        setFoldersContent(content);
      }
    }
  }, [fetchZoFilePrefixesRes]);

  useEffect(() => {
    if (createZoFolderRes?.isSuccess) {
      setCreateFolderOpen(false);
      setFolderName('');
      fetchZoFilePrefixesReq({
        workspaceId: workspaceId,
        prefix: folderPrefix,
      });
    }
  }, [createZoFolderRes]);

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
    console.log('test: folderPrefix: ', folderPrefix);
    console.log('test: baseFolderPrefix: ', baseFolderPrefix);
  }, [folderPrefix, baseFolderPrefix]);

  return {
    baseFolderPrefix,
    baseFoldersContent: fetchBaseFilePrefixesRes?.data?.data || [],
    breadCrumbs,
    columns,
    createFolderOpen,
    dragActive,
    folderName,
    folderPrefix,
    foldersContent,
    handleCreateFolder,
    handleCrumbClick,
    handleFolderClick,
    handleItemClick,
    handleUploadFile,
    handleUploadFolder,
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
    setBaseFolderPrefix,
    setBreadCrumbs,
    setCreateFolderOpen,
    setDragActive,
    setFolderName,
    setFolderPrefix,
    toastObj,
    uploadType,
  };
};
