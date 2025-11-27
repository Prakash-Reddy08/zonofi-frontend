import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import './add-content-drawer.scss';
import { getDocumentAsync } from '@zonofi/shared';
import {
  dispatch,
  embedFiles,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  updateObj,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useEmbedFileMutation,
} from '@zonofi/seller-rtk-store';

interface UploadProgress {
  percentage: number;
  loaded: number;
  total: number;
  uploadedMB: string;
  totalMB: string;
  status: 'pending' | 'uploading' | 'completed' | 'error';
}

export const useAddContentDrawer = (
  onCloseDrawer: () => void,
  setShowSuccessTooltip: (val: boolean) => void,
  handleAddContent: () => void
) => {
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

  const workspaceId = useAppSelector(getWorkspaceId);

  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>();
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Track upload progress for each file
  const [uploadProgress, setUploadProgress] = useState<
    Record<string, UploadProgress>
  >({});
  const [isUploading, setIsUploading] = useState(false);
  const [s3Keys, setS3Keys] = useState<string[]>([]);
  const [embedFilesObj, setEmbedFilesObj] = useState<embedFiles[]>([]);

  const [embedFilesReq, embedFilesRes] = useEmbedFileMutation();
  const [uploadFilesReq, uploadFilesRes] = useCreateZoFileObjectsMutation();

  // Helper function to create a unique key for each file
  const getFileKey = (file: File, index: number) => {
    return `${file.name}-${file.size}-${index}`;
  };

  const startAgentTraining = () => {
    embedFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      files: embedFilesObj,
    });
    // onAgentSuccess();
  };

  // Upload single file to S3 with progress tracking
  const uploadFileToS3 = (
    file: File,
    presignedUrl: string,
    fileKey: string
  ): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      // Initialize progress state
      setUploadProgress((prev) => ({
        ...prev,
        [fileKey]: {
          percentage: 0,
          loaded: 0,
          total: file.size,
          uploadedMB: '0.00',
          totalMB: (file.size / (1024 * 1024)).toFixed(2),
          status: 'uploading',
        },
      }));

      // Track upload progress
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const percentage = Math.round((event.loaded / event.total) * 100);
          const uploadedMB = (event.loaded / (1024 * 1024)).toFixed(2);
          const totalMB = (event.total / (1024 * 1024)).toFixed(2);

          setUploadProgress((prev) => ({
            ...prev,
            [fileKey]: {
              percentage,
              loaded: event.loaded,
              total: event.total,
              uploadedMB,
              totalMB,
              status: 'uploading',
            },
          }));
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          console.log('upload status: ', xhr?.status, ' xhr obj : ', xhr);
          setUploadProgress((prev) => ({
            ...prev,
            [fileKey]: {
              ...prev[fileKey],
              percentage: 100,
              status: 'completed',
            },
          }));
          resolve(true);
        } else {
          setUploadProgress((prev) => ({
            ...prev,
            [fileKey]: {
              ...prev[fileKey],
              status: 'error',
            },
          }));
          reject(new Error(`S3 upload failed: ${xhr.status}`));
        }
      });

      xhr.addEventListener('error', () => {
        setUploadProgress((prev) => ({
          ...prev,
          [fileKey]: {
            ...prev[fileKey],
            status: 'error',
          },
        }));
        reject(new Error('S3 upload failed'));
      });

      xhr.open('PUT', presignedUrl);
      xhr.setRequestHeader('Content-Type', file.type);
      xhr.send(file);
    });
  };

  const extractS3Info = (presignedUrl: string) => {
    const url = new URL(presignedUrl);

    const hostParts = url.hostname.split('.');
    const bucket = hostParts[0];

    const key = url.pathname.startsWith('/')
      ? url.pathname.slice(1)
      : url.pathname;

    return { bucket, key };
  };

  const openFileSelector = () => {
    getDocumentAsync({
      type: '*',
      multiple: true,
      maxFileSize: MAX_FILE_SIZE,
    })
      .then(handleFileResult)
      .catch(console.log);
  };

  const handleFileResult = (result: any) => {
    let files = [];
    const ALLOWED_TYPES = [
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/csv',
      'text/plain',
      'application/pdf',
    ];
    for (const uploadedContent of result.output) {
      const file = uploadedContent?.file;
      console.log(file.type, 'return the fileType');

      if (!file) return;

      if (file.size > MAX_FILE_SIZE) {
        showErrorToast(`File exceeds the maximum size of 5MB`);
        setErrorMsg(`File exceeds the maximum size of 5MB`);
        return;
      }
      if (!ALLOWED_TYPES.includes(file.type)) {
        showErrorToast(`${file.name} is not a supported file type`);
        setErrorMsg(`${file.name} is not a supported file type`);
        return;
      }

      files.push(file);
    }

    setUploadedFiles(files);

    // Initialize progress state for all files
    const initialProgress: Record<string, UploadProgress> = {};
    files.forEach((file, index) => {
      const fileKey = getFileKey(file, index);
      initialProgress[fileKey] = {
        percentage: 0,
        loaded: 0,
        total: file.size,
        uploadedMB: '0.00',
        totalMB: (file.size / (1024 * 1024)).toFixed(2),
        status: 'pending',
      };
    });
    setUploadProgress(initialProgress);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    handleFileResult({ output: [{ file }] });
  };

  const showErrorToast = (msg: string) => {
    dispatch(
      showToast({
        canDisplay: true,
        message: msg,
        responseStatus: 'Upload failed!',
        type: ErrorVariants.DANGER,
      })
    );
  };

  const hadnleUploadFiles = () => {
    if (!uploadedFiles) return;
    uploadFilesToS3();
  };

  const uploadFilesToS3 = () => {
    const uploadReq = uploadedFiles.map((file) => {
      return {
        name: file.name,
        suffix: file.name,
        documentType: 'knowledge',
        type: 'file',
      };
    });
    console.log('uploadReq : ', uploadReq);
    setIsUploading(true);
    uploadFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        uploadReq: uploadReq,
      },
    });
  };

  // Helper function to get overall upload progress
  const getOverallProgress = () => {
    const progressValues = Object.values(uploadProgress);
    if (progressValues.length === 0) return 0;

    const totalProgress = progressValues.reduce(
      (sum, progress) => sum + progress.percentage,
      0
    );
    return Math.round(totalProgress / progressValues.length);
  };

  // Helper function to get upload status summary
  const getUploadStatusSummary = () => {
    const progressValues = Object.values(uploadProgress);
    const completed = progressValues.filter(
      (p) => p.status === 'completed'
    ).length;
    const failed = progressValues.filter((p) => p.status === 'error').length;
    const uploading = progressValues.filter(
      (p) => p.status === 'uploading'
    ).length;
    const pending = progressValues.filter((p) => p.status === 'pending').length;

    return {
      completed,
      failed,
      uploading,
      pending,
      total: progressValues.length,
    };
  };

  useEffect(() => {
    const uploadFiles = async () => {
      if (uploadFilesRes?.isSuccess && uploadFilesRes?.data && uploadedFiles) {
        console.log('received uploadfiles res : ', uploadFilesRes?.data);
        const data = uploadFilesRes?.data?.data || [];
        const request: updateObj[] = [];
        const keys: string[] = [];
        const extractedObjects: embedFiles[] = [];

        try {
          // Upload all files in parallel with progress tracking
          await Promise.all(
            data.map(async (item, index) => {
              const file = uploadedFiles[index];
              const fileKey = getFileKey(file, index);
              const object = extractS3Info(item?.presignedUrl);
              keys.push(object.key);
              extractedObjects.push(object);

              try {
                await uploadFileToS3(file, item.presignedUrl, fileKey);

                request.push({
                  action: 'assign_tag',
                  type: 'file',
                  suffix: file.name,
                  documentType: 'knowledge',
                  tags: ['knowledge'],
                });
              } catch (error) {
                console.error(`Failed to upload ${file.name}:`, error);
                showErrorToast(`Failed to upload ${file.name}`);
              }
            })
          );
        } catch (error) {
          console.error('Upload process failed:', error);
          showErrorToast('Upload process failed');
        } finally {
          setIsUploading(false);
        }

        setEmbedFilesObj(extractedObjects);
        setS3Keys(keys);
      }
    };
    uploadFiles();
  }, [uploadFilesRes]);

  useEffect(() => {
    if (!_.isEmpty(uploadedFiles) && !_.isEmpty(uploadProgress)) {
      // Check if all uploads completed successfully
      const allCompleted = Object.values(uploadProgress).every(
        (progress) => progress.status === 'completed'
      );

      // TODO : Add embedURL function to index the uploded files

      if (allCompleted) {
        dispatch(
          showToast({
            canDisplay: true,
            message: 'All files uploaded successfully!',
            responseStatus: 'Upload completed!',
            type: ErrorVariants.SUCCESS,
          })
        );
        setShowSuccessTooltip(true);
        startAgentTraining();
        setTimeout(() => {
          setShowSuccessTooltip(false);
          onCloseDrawer();
          handleAddContent();
          setUploadedFiles([]);
        }, 2000);
      }
    }
  }, [uploadProgress]);

  return {
    isDragOver,
    setIsDragOver,
    uploadedFiles,
    setUploadedFiles,
    openFileSelector,
    handleDrop,
    hadnleUploadFiles,
    getOverallProgress,
    getUploadStatusSummary,
    isUploading,
    uploadProgress,
    getFileKey,
    errorMsg,
    setErrorMsg,
  };
};
