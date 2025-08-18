import {
  CustomerSearchResponse,
  dispatch,
  embedFiles,
  getShouldTrainAgent,
  getWorkspace,
  logOut,
  updateShouldTrainAgent,
  useAppSelector,
  useCreateZoFileObjectsMutation,
  useEmbedFileMutation,
  useGetIndexingStatusMutation,
  useLazyGetCustomerListQuery,
  useLazyGetWorkspaceQuery,
  useLazySearchCustomerQuery,
  useLogoutMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SIGNUP_ONBOARDING } from '../navigation';
import { useNavigate } from 'react-router-dom';

export const useSignupOnboardingScreen = () => {
  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const shouldTrainAgent = useAppSelector(getShouldTrainAgent);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isPollingRef = useRef<boolean>(false);

  const [files, setFiles] = useState<File[]>([]);
  const [fileContent, setFileContent] = useState<string>('');
  const [viewFile, setViewFile] = useState<boolean>(false);
  const [embedFilesObj, setEmbedFilesObj] = useState<embedFiles[]>([]);
  const [msgText, setMsgText] = useState<string>('');
  const [s3Keys, setS3Keys] = useState<string[]>([]);
  const [showWelcomeModal, setShowWelcomeModal] = useState<boolean>(true);
  const [showAgentReadyModal, setShowAgentReadyModal] =
    useState<boolean>(false);

  const [customer, setCustomer] = useState<CustomerSearchResponse | null>(null);

  const [uploadFilesReq, uploadFilesRes] = useCreateZoFileObjectsMutation();
  const [embedFilesReq, embedFilesRes] = useEmbedFileMutation();
  const [getIndexingStatusReq, getIndexingStatusRes] =
    useGetIndexingStatusMutation();
  const [getCustomersListReq, getCustomersListRes] =
    useLazyGetCustomerListQuery();
  const [getCustomerDetailsReq, getCustomerDetailsRes] =
    useLazySearchCustomerQuery();

  const [logoutApi] = useLogoutMutation();
  const [fetchWorkspacesReq, fetchWorkspacesRes] = useLazyGetWorkspaceQuery();

  const fileUrl = useMemo(() => {
    const fileName = `${workspace?.industry}.txt`;
    const fileUrl = `https://zotok-marketing.s3.ap-south-1.amazonaws.com/bot-traning-files/${fileName}`;

    return fileUrl;
  }, [workspace?.industry]);

  const cleanupPolling = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    isPollingRef.current = false;
  }, []);

  const testAIAgent = () => {
    setShowAgentReadyModal(false);
    dispatch(updateShouldTrainAgent(false));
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      if (e.shiftKey) {
        return;
      } else {
        e.preventDefault();
        // if (!isEmpty(msgText.trim())) {
        //   sendWhatsappMessage();
        // }
      }
    }
  };

  const handleViewClick = () => {
    if (!files) {
      alert('Please select a file first');
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      const content = e.target?.result as string;
      setFileContent(content);
    };

    reader.onerror = () => {
      alert('Error reading file');
    };

    reader.readAsText(files[0]);
  };

  const logoutUser = () => {
    navigate('/login');
    logoutApi();
    dispatch(logOut());
  };

  const navigateToRetrainScreen = () => {
    navigate(SIGNUP_ONBOARDING.RETRAIN_AGENT.path);
  };

  const sendWhatsappMessage = () => {
    //write logic to send whatsapp message through mock api
  };

  const startTrainingPolling = useCallback(() => {
    if (isPollingRef.current) {
      console.log('Polling already in progress, skipping...');
      return;
    }

    cleanupPolling();

    const pollApi = () => {
      if (!isPollingRef.current) return;

      getIndexingStatusReq({
        params: { sellerWorkspaceId: workspace?.id },
        body: { s3Keys },
      });
    };

    if (s3Keys.length > 0 && workspace?.id) {
      console.log('Starting polling...', { s3Keys });
      isPollingRef.current = true;

      pollApi();

      intervalRef.current = setInterval(pollApi, 3000);

      timeoutRef.current = setTimeout(() => {
        console.log('Polling timeout reached');
        cleanupPolling();
        setShowWelcomeModal(false);
        setShowAgentReadyModal(true);
      }, 10000);
    } else {
      console.log('No s3Keys or workspace, skipping to ready modal');
      setShowWelcomeModal(false);
      setShowAgentReadyModal(true);
    }
  }, [s3Keys, workspace?.id, getIndexingStatusReq, cleanupPolling]);

  const trainWithSampleFile = () => {
    const fileName = `${workspace?.industry}.txt`;
    console.log('test: workspace: ', workspace);
    console.log('test: industry: ', workspace?.industry);

    fetch(fileUrl)
      .then((response) => {
        if (!response.ok) throw new Error('Failed to fetch sample file');
        return response.blob();
      })
      .then((blob) => {
        const file = new File([blob], fileName, {
          type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        });
        setFiles([file]);

        const uploadReq = [
          {
            name: file.name,
            suffix: file.name,
            documentType: 'knowledge',
            type: 'file',
          },
        ];

        uploadFilesReq({
          params: { sellerWorkspaceId: workspace?.id },
          body: { uploadReq },
        });
      })
      .catch((err) => console.error('Error loading sample file:', err));
  };

  const viewSampleFile = () => {
    setViewFile(true);
    handleViewClick();
  };

  useEffect(() => {
    return () => {
      cleanupPolling();
    };
  }, [cleanupPolling]);

  useEffect(() => {
    fetchWorkspacesReq();
  }, []);

  useEffect(() => {
    if (fetchWorkspacesRes?.isSuccess) {
      if (workspace?.id) {
        getCustomersListReq({
          workspaceId: workspace?.id,
        });
        if (shouldTrainAgent) {
          trainWithSampleFile();
        }
      }
    }
  }, [fetchWorkspacesRes, workspace?.id]);

  useEffect(() => {
    if (getCustomersListRes?.isSuccess && getCustomersListRes?.data) {
      const customersData = getCustomersListRes?.data ?? [];
      getCustomerDetailsReq({
        workspaceId: workspace?.id,
        inviteId: customersData?.customers?.[0]?.id || '',
        includeCFA: false,
        includeInactive: false,
      });
    }
  }, [getCustomersListRes, workspace?.id, getCustomerDetailsReq]);

  useEffect(() => {
    if (getCustomerDetailsRes?.isSuccess && getCustomerDetailsRes?.data) {
      setCustomer(getCustomerDetailsRes?.data);
    }
  }, [getCustomerDetailsRes]);

  useEffect(() => {
    if (uploadFilesRes?.isSuccess && uploadFilesRes?.data && files.length > 0) {
      const data = uploadFilesRes.data.data || [];
      const keys: string[] = [];
      const extractedObjects: embedFiles[] = [];

      Promise.all(
        data.map((item, index) => {
          const file = files[index];
          const object = extractS3Info(item?.presignedUrl);
          keys.push(object.key);
          extractedObjects.push(object);

          return fetch(item.presignedUrl, {
            method: 'PUT',
            body: file,
            headers: { 'Content-Type': file.type },
          }).then((res) => {
            if (!res.ok) throw new Error('Failed to upload file to S3');
          });
        }),
      )
        .then(() => {
          setEmbedFilesObj(extractedObjects);
          setS3Keys(keys);
        })
        .catch((err) => console.error('S3 upload error:', err));
    }
  }, [uploadFilesRes, files]);

  useEffect(() => {
    if (embedFilesObj.length > 0) {
      setShowWelcomeModal(true);
      setShowAgentReadyModal(false);
      embedFilesReq({
        params: { sellerWorkspaceId: workspace?.id },
        files: embedFilesObj,
      });
    }
  }, [embedFilesObj, embedFilesReq, workspace?.id]);

  useEffect(() => {
    if (embedFilesRes?.isSuccess) {
      startTrainingPolling();
    } else if (embedFilesRes?.isError) {
      cleanupPolling(); // Clean up on error
      setShowWelcomeModal(false);
    }
  }, [embedFilesRes, startTrainingPolling, cleanupPolling]);

  useEffect(() => {
    if (getIndexingStatusRes?.isSuccess && getIndexingStatusRes?.data) {
      const allIndexed = getIndexingStatusRes.data.data.every((item) =>
        item.tags.some((tag) => tag.Key === 'indexed' && tag.Value === 'true'),
      );

      if (allIndexed) {
        console.log('All files indexed, stopping polling');
        cleanupPolling();
        setShowWelcomeModal(false);
        setShowAgentReadyModal(true);
      }
    }
  }, [getIndexingStatusRes, cleanupPolling]);

  useEffect(() => {
    console.log('test: customer: ', customer);
    console.log('test: fileContent: ', fileContent);
  }, [customer, fileContent]);

  return {
    fileContent,
    handleKeyDown,
    logoutUser,
    msgText,
    navigateToRetrainScreen,
    sendWhatsappMessage,
    setMsgText,
    setViewFile,
    shouldTrainAgent,
    showAgentReadyModal,
    showWelcomeModal,
    testAIAgent,
    viewFile,
    viewSampleFile,
  };
};
