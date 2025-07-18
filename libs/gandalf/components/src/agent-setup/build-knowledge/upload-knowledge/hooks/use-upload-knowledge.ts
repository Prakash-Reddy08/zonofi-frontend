import {
  TEST_AGENT_ROUTES,
  updateAgentFlowProgress,
} from '@zonofi/gandalf-utilities';
import {
  embedFiles,
  getWorkspaceId,
  ListZoFileResponse,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useEmbedFileMutation,
  useListZoFilePrefixesMutation,
  useUpdateZoFileObjectsMutation,
  getWorkspace,
  useGetIndexingStatusMutation,
} from '@zonofi/seller-rtk-store';
import { toast } from 'react-toastify';
import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { isEmpty } from 'lodash';

export const useUploadKnowledge = ({
  updateS3Keys = () => {},
  upgradeKnowledge,
}: {
  updateS3Keys?: (keys: string[]) => void;
  upgradeKnowledge: boolean;
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = useMemo(
    () => new URLSearchParams(location.search),
    [location.search]
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [knowledgeFiles, setKnowledgeFiles] = useState<ListZoFileResponse[]>(
    []
  );
  const [embedFilesObj, setEmbedFilesObj] = useState<embedFiles[]>([]);
  const [s3Keys, setS3Keys] = useState<string[]>([]);
  const [isFileUploading, setIsFileUploading] = useState<boolean>(false);
  const [initialFileCount, setInitialFileCount] = useState<number | null>(null);

  // Training states
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [trainingCompleted, setTrainingCompleted] = useState<boolean>(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [embedFilesReq, embedFilesRes] = useEmbedFileMutation();
  const [uploadFilesReq, uploadFilesRes] = useCreateZoFileObjectsMutation();
  const [fetchFilesReq, fetchFilesRes] = useListZoFilePrefixesMutation();
  const [fileActionReq, fileActionRes] = useUpdateZoFileObjectsMutation();
  const [getIndexingStatusReq, getIndexingStatusRes] =
    useGetIndexingStatusMutation();

  const workspaceData = useAppSelector(getWorkspace);
  const performAction = useCallback((action: string, suffix: string) => {
    fileActionReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: [
          {
            action: action,
            documentType: 'knowledge',
            suffix: suffix,
            type: 'file',
          },
        ],
      },
    });
  }, []);

  const deleteKnowledgeFile = useCallback((suffix: string) => {
    performAction('delete', suffix);
  }, []);

  const downloadKnowledgeFile = useCallback((suffix: string) => {
    performAction('download', suffix);
  }, []);

  const extractS3Info = (presignedUrl: string) => {
    const url = new URL(presignedUrl);

    const hostParts = url.hostname.split('.');
    const bucket = hostParts[0];

    const key = url.pathname.startsWith('/')
      ? url.pathname.slice(1)
      : url.pathname;

    return { bucket, key };
  };

  const fetchFiles = useCallback(() => {
    fetchFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: 'knowledge',
      },
    });
  }, [workspaceId]); // eslint-disable-line react-hooks/exhaustive-deps

  const goBack = () => {
    navigate(-1);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const sanitizedFiles = Array.from(files).map((file) => {
        const sanitizedFileName = file.name.replace(/\s+/g, '');
        return new File([file], sanitizedFileName, { type: file.type });
      });
      setFiles((prev) => [...prev, ...sanitizedFiles]);
    }
  };

  const handleSelect = () => {
    inputRef.current?.click();
  };

  const navigateToTestAgent = () => {
    navigate(TEST_AGENT_ROUTES.TEST_AGENT.path);
  };

  const startAgentTraining = () => {
    updateAgentFlowProgress(1);
    setIsTraining(true);
    setTrainingCompleted(false);
    embedFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      files: embedFilesObj,
    });
  };

  const startTrainingPolling = useCallback(() => {
    const pollApi = async () => {
      try {
        await getIndexingStatusReq({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            s3Keys: s3Keys,
          },
        });
      } catch (error) {
        console.log('Polling error: ', error);
      }
    };

    if (s3Keys.length > 0) {
      pollApi();
      intervalRef.current = setInterval(pollApi, 3000);

      timeoutRef.current = setTimeout(() => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setTrainingCompleted(true);
        toast.error('Training timeout - please try again');
      }, 60000);
    } else {
      setTrainingCompleted(true);
    }
  }, [s3Keys, workspaceId, getIndexingStatusReq]);

  const uploadFilesToS3 = () => {
    const uploadReq = files.map((file) => {
      return {
        name: file.name,
        suffix: file.name,
        documentType: 'knowledge',
        type: 'file',
      };
    });
    uploadFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        uploadReq: uploadReq,
      },
    });
    setIsFileUploading(true);
  };

  const viewKnowledgeFile = useCallback((suffix: string) => {
    performAction('view', suffix);
  }, []);

  useEffect(() => {
    const uploadFiles = async () => {
      if (uploadFilesRes?.isSuccess && uploadFilesRes?.data) {
        const data = uploadFilesRes?.data?.data || [];
        const keys: string[] = [];
        const extractedObjects: embedFiles[] = [];
        await Promise.all(
          data.map(async (item, index) => {
            const file = files[index];
            const object = extractS3Info(item?.presignedUrl);
            keys.push(object.key);
            extractedObjects.push(object);

            try {
              const uploadToS3Response = await fetch(item.presignedUrl, {
                method: 'PUT',
                body: file,
                headers: {
                  'Content-Type': file.type,
                },
              });

              if (!uploadToS3Response.ok) {
                toast.error('Failed to upload file to S3');
                throw new Error('Failed to upload file to S3');
              }
            } catch (e) {
              toast.error('Error occured file uploading the files');
            } finally {
              fetchFiles();
              setIsFileUploading(false);
            }
          })
        );

        setEmbedFilesObj(extractedObjects);
        setS3Keys(keys);
      } else {
        toast.error('Error occured while uploading the files');
      }
    };
    uploadFiles();
  }, [uploadFilesRes]);

  useEffect(() => {
    if (embedFilesRes?.isSuccess) {
      // Start training polling instead of navigating
      startTrainingPolling();
      console.log('test: api success');
    } else if (embedFilesRes?.isError) {
      setIsTraining(false);
      toast.error('Failed to start agent training');
    }
  }, [embedFilesRes, startTrainingPolling]);

  // Handle indexing status polling response
  useEffect(() => {
    if (getIndexingStatusRes?.isSuccess && getIndexingStatusRes?.data) {
      const allIndexed = getIndexingStatusRes.data.data.every((item) =>
        item.tags.some((tag) => tag.Key === 'indexed' && tag.Value === 'true')
      );

      if (allIndexed) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setTrainingCompleted(true);
        toast.success('Agent training completed successfully!');
      }
    } else if (getIndexingStatusRes?.isError) {
      console.log('Indexing status error:', getIndexingStatusRes.error);
    }
  }, [getIndexingStatusRes]);

  // Cleanup intervals on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  useEffect(() => {
    fetchFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: 'knowledge',
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isEmpty(files)) uploadFilesToS3();
  }, [files]);

  const onUseSampleFile = async () => {
    try {
      const fileName = `${workspaceData?.industry}.docx`;
      const fileUrl = `https://zotok-marketing.s3.ap-south-1.amazonaws.com/bot-traning-files/${fileName}`;

      // Fetch the file from the URL
      const response = await fetch(fileUrl);
      if (!response.ok) {
        throw new Error('Failed to fetch sample file');
      }

      const blob = await response.blob();
      const file = new File([blob], fileName, {
        type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      });

      setFiles([file]);
    } catch (error) {
      toast.error('Failed to load sample file');
      console.error('Error loading sample file:', error);
    }
  };

  useEffect(() => {
    if (fetchFilesRes?.isSuccess && fetchFilesRes?.data) {
      const filteredFiles = fetchFilesRes?.data?.data?.files?.filter(
        (item) => item?.name !== 'readMe.txt'
      );

      // Set initial file count on first load when upgradeKnowledge is true
      if (initialFileCount === null && searchParams.get('upgrade')) {
        setInitialFileCount(filteredFiles?.length || 0);
      }

      if (filteredFiles && filteredFiles.length === 0) {
        // Add hardcoded file when no files are present
        // const industryFile = {
        //   name: `${workspaceData?.industry}.docx`,
        //   url: `https://zotok-marketing.s3.ap-south-1.amazonaws.com/bot-traning-files/${workspaceData?.industry}.docx`,
        //   size: 0, // Default size since we don't know the actual size
        //   type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        //   isUploaded: true,
        //   id: `${workspaceData?.industry}-doc`,
        //   isDir: false,
        //   documentType: 'knowledge',
        // };
        // setKnowledgeFiles([industryFile]);
      } else {
        setKnowledgeFiles(filteredFiles);
      }
    }
  }, [
    fetchFilesRes?.data,
    fetchFilesRes?.isSuccess,
    searchParams.get('upgrade'),
  ]);

  useEffect(() => {
    if (fileActionRes?.isSuccess) {
      const data = fileActionRes?.data?.data?.[0];
      if (data) {
        const action = fileActionRes?.originalArgs?.body?.request[0]?.action;
        switch (action) {
          case 'view':
          case 'download':
            window.open(data.presignedUrl, '_blank', 'noopener, noreferrer');
            break;
          case 'delete':
            toast.success('Deleted Successfully');
            // Add a small delay to ensure server has processed the delete
            setTimeout(() => {
              fetchFiles();
            }, 500);
            break;
          default:
            break;
        }
      }
    }
  }, [fileActionRes]);

  let isUploadAndTrainAgentDisabled = false;

  // Check if this is an upgrade flow and no new files have been added
  if (searchParams.get('upgrade') && initialFileCount !== null) {
    const currentFileCount = knowledgeFiles.length;
    // Disable button if no new files have been added since initial load
    isUploadAndTrainAgentDisabled = currentFileCount <= initialFileCount;
  }

  return {
    areFilesBeingFetched: fetchFilesRes?.isLoading || isFileUploading,
    deleteKnowledgeFile,
    downloadKnowledgeFile,
    goBack,
    handleFileChange,
    handleSelect,
    inputRef,
    knowledgeFiles,
    navigateToTestAgent,
    startAgentTraining,
    viewKnowledgeFile,
    onUseSampleFile,
    isTraining,
    trainingCompleted,
    isUploadAndTrainAgentDisabled,
  };
};
