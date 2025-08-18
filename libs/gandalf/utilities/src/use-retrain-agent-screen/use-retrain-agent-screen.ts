import {
  embedFiles,
  getWorkspaceId,
  ListZoFileResponse,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useListZoFilePrefixesMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { SIGNUP_ONBOARDING } from '../navigation';
import { useNavigate } from 'react-router-dom';

export const useRetrainAgentScreen = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [knowledgeFiles, setKnowledgeFiles] = useState<ListZoFileResponse[]>(
    [],
  );
  const [files, setFiles] = useState<File[]>([]);
  const [s3Keys, setS3Keys] = useState<string[]>([]);
  const [isFileUploading, setIsFileUploading] = useState<boolean>(false);
  const [embedFilesObj, setEmbedFilesObj] = useState<embedFiles[]>([]);
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [trainingCompleted, setTrainingCompleted] = useState<boolean>(false);
  const [fetchFilesReq, fetchFilesRes] = useListZoFilePrefixesMutation();
  const [uploadFilesReq, uploadFilesRes] = useCreateZoFileObjectsMutation();

  const extractS3Info = (presignedUrl: string) => {
    const url = new URL(presignedUrl);

    const hostParts = url.hostname.split('.');
    const bucket = hostParts[0];

    const key = url.pathname.startsWith('/')
      ? url.pathname.slice(1)
      : url.pathname;

    return { bucket, key };
  };

  const fetchFiles = () => {
    fetchFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        documentType: 'knowledge',
      },
    });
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

  const navigateBackToAgentScreen = () => {
    navigate(SIGNUP_ONBOARDING.TEST_AGENT.path, { replace: true });
  };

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

  useEffect(() => {
    fetchFiles();
  }, []);

  useEffect(() => {
    if (fetchFilesRes?.isSuccess && fetchFilesRes?.data) {
      const filteredFiles = fetchFilesRes?.data?.data?.files?.filter(
        (item) => item?.name !== 'readMe.txt',
      );

      setKnowledgeFiles(filteredFiles);
    }
  }, [fetchFilesRes]);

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
              console.log('test: fetchfiles api called');
              fetchFiles();
              setIsFileUploading(false);
            }
          }),
        );

        setEmbedFilesObj(extractedObjects);
        setS3Keys(keys);
      } else {
        setIsFileUploading(false);
        toast.error('Error occured while uploading the files');
      }
    };
    uploadFiles();
  }, [uploadFilesRes]);

  useEffect(() => {
    console.log('test: files: ', files);
  }, [files]);

  useEffect(() => {
    console.log('test: knowledgeFiles: ', knowledgeFiles);
  }, [knowledgeFiles]);

  useEffect(() => {
    console.log('test: isFileUploading: ', isFileUploading);
  }, [isFileUploading]);

  return {
    areFilesBeingFetched: fetchFilesRes?.isLoading || isFileUploading,
    embedFilesObj,
    files,
    handleFileChange,
    handleSelect,
    inputRef,
    isFileUploading,
    isTraining,
    knowledgeFiles,
    navigateBackToAgentScreen,
    s3Keys,
    setIsTraining,
    setTrainingCompleted,
    trainingCompleted,
    uploadFilesToS3,
  };
};
