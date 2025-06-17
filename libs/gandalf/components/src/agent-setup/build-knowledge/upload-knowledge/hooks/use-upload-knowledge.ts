import {
  BUILD_KNOWLEDGE_ROUTES,
  TEST_AGENT_ROUTES,
  updateAgentFlowProgress,
} from '@zonofi/gandalf-utilities';
import {
  embedFiles,
  getWorkspaceId,
  updateObj,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useEmbedFileMutation,
  useUpdateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useUploadKnowledge = ({
  updateS3Keys = () => {},
  upgradeKnowledge,
}: {
  updateS3Keys?: (keys: string[]) => void;
  upgradeKnowledge: boolean;
}) => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [filesUploading, setFilesUploading] = useState<boolean>(false);
  const [embedFilesObj, setEmbedFilesObj] = useState<embedFiles[]>([]);
  const [s3Keys, setS3Keys] = useState<string[]>([]);
  const [assignTagReq, assignTagRes] = useUpdateZoFileObjectsMutation();
  const [embedFilesReq, embedFilesRes] = useEmbedFileMutation();
  const [uploadFilesReq, uploadFilesRes] = useCreateZoFileObjectsMutation();

  const deleteFile = (indexToDelete: number) => {
    setFiles((prevFiles) =>
      prevFiles.filter((_, index) => index !== indexToDelete)
    );
    console.log('test: delete clicked');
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
    embedFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      files: embedFilesObj,
    });
    // onAgentSuccess();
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
    setFilesUploading(true);
    uploadFilesReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        uploadReq: uploadReq,
      },
    });
  };

  const viewFile = (file: File) => {
    window.open(URL.createObjectURL(file), '_blank');
  };

  useEffect(() => {
    const uploadFiles = async () => {
      if (uploadFilesRes?.isSuccess && uploadFilesRes?.data) {
        const data = uploadFilesRes?.data?.data || [];
        const request: updateObj[] = [];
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
                throw new Error('Failed to upload file to S3');
              } else {
                await updateAgentFlowProgress(1);
                request.push({
                  action: 'assign_tag',
                  type: 'file',
                  suffix: file.name,
                  documentType: 'knowledge',
                  tags: ['knowledge'],
                });
              }
            } catch (e) {
              //do something
            }
          })
        );

        setEmbedFilesObj(extractedObjects);
        setS3Keys(keys);
        assignTagReq({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            request: request,
          },
        });
      }
    };
    uploadFiles();
  }, [uploadFilesRes]);

  useEffect(() => {
    if (assignTagRes?.isSuccess) {
      setFilesUploading(false);
      startAgentTraining();
    }
  }, [assignTagRes]);

  useEffect(() => {
    if (embedFilesRes?.isSuccess) {
      updateS3Keys(s3Keys);
      upgradeKnowledge
        ? navigate(TEST_AGENT_ROUTES.AGENT_TRAINING.path)
        : navigate(BUILD_KNOWLEDGE_ROUTES.AGENT_TRAINING.path);
    } else if (embedFilesRes?.isError) {
      upgradeKnowledge
        ? navigate(TEST_AGENT_ROUTES.AGENT_TRAINING.path)
        : navigate(BUILD_KNOWLEDGE_ROUTES.AGENT_TRAINING.path);
    }
  }, [embedFilesRes, navigate]);

  useEffect(() => {
    console.log('files: ', files);
    console.log('test: embedFilesObj: ', embedFilesObj);
  }, [files, embedFilesObj]);

  return {
    deleteFile,
    files,
    filesUploading,
    handleFileChange,
    handleSelect,
    inputRef,
    navigateToTestAgent,
    uploadFilesToS3,
    viewFile,
  };
};
