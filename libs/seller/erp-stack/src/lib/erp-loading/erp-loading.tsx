import React, { useEffect, useState } from 'react';
import './erp-loading.scss';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import { getConfigValue } from '@zonofi/common';
import {
  ListErpUploadsStatus,
  getToken,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { LinearProgress } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import { useSearchParams } from 'react-router-dom';
import _ from 'lodash';

interface ERPLoadingProps {
  erpBatchId: string;
  uploadBatchId: string;
  onCompleteProcessing: () => void;
  master?: string;
}

interface ERPEventResponse {
  status: ListErpUploadsStatus;
  workspaceId: string;
  erpSyncBatchId: string;
  message: string;
  requestId: string;
  uploadBatchId?: string;
  sellerWorkspaceId: string;
}

export const ERPLoading: React.FC<ERPLoadingProps> = ({
  erpBatchId,
  uploadBatchId,
  onCompleteProcessing,
  master = 'Records',
}) => {
  const [params, setParams] = useSearchParams();
  const workspaceId = useAppSelector(getWorkspaceId);
  const accessToken = useAppSelector(getToken);

  const [progress, setProgress] = useState(0);
  const [currentStatus, setCurrentStatus] = useState<ListErpUploadsStatus>();

  useEffect(() => {
    console.log('useEffect running');
    let ctrl = new AbortController();
    const fetchData = async () => {
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'communication-v2/api/sse/listen?sellerWorkspaceId=' +
            workspaceId,
          {
            headers: {
              Accept: 'text/event-stream',
              Authorization: 'Bearer ' + accessToken,
            },
            signal: ctrl.signal,
            onopen: async (res) => {
              console.log('connection established');
              console.log('res: ', res);
              const contentType = res.headers.get('content-type');
              console.log('contentType: ', contentType);
              if (!contentType && !contentType?.includes('text/event-stream')) {
                console.log('Content type is not event stream');
                console.log('aborting connection');
                ctrl.abort();
              }
            },
            onmessage(event) {
              console.log('received event');
              console.log('event: ', event);
              console.log('event.data: ', event?.data);
              if (!event?.data?.length) {
                return;
              }
              const eventResponse: ERPEventResponse = JSON.parse(event?.data);

              console.log('eventResponse: ', eventResponse);

              if (
                eventResponse?.erpSyncBatchId === erpBatchId ||
                eventResponse?.uploadBatchId === uploadBatchId
              ) {
                setCurrentStatus(eventResponse?.status);
                if (eventResponse?.uploadBatchId) {
                  setParams({
                    uploadBatchId: eventResponse?.uploadBatchId || '',
                  });
                }
              }
            },
            onclose() {
              console.log('Connection closed by the server');
              console.log('aborting connection');
              ctrl.abort();
              // New instance of ctrl will discard the earlier connection completely
              ctrl = new AbortController();
            },
            onerror(err) {
              console.log('onerror triggered');
              console.log('err', err);
              throw new Error(err);
            },
          }
        );
      } catch (error) {
        console.log('error: ', error);
        console.log('aborting connection');
        ctrl.abort();
        // New instance of ctrl will discard the earlier connection completely
        ctrl = new AbortController();
        fetchData();
      }
    };

    fetchData();

    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, []);

  useEffect(() => {
    if (currentStatus) {
      setProgress(progress + 25);
    }
  }, [currentStatus]);

  useEffect(() => {
    if (
      progress === 100 ||
      currentStatus === ListErpUploadsStatus.READY_TO_PROCESS
    ) {
      setTimeout(() => {
        onCompleteProcessing();
      }, 1000);
    }
  }, [progress]);

  console.log('currentStatus: ', currentStatus);
  console.log('progress: ', progress);

  return (
    <div className="erp-loading">
      <div className="erp-loading-root">
        <img src={SHARED_SVGS.HourGlass} />
        <span className="erp-loading-title primary-font-bold seller-font-size-heading">
          Please wait while we process your uploaded file.
        </span>
        <span className="erp-loading-description  primary-font-regular seller-font-size-medium">
          We’re checking if any of the uploaded{' '}
          {master ? master + 's' : 'records'} already exist in the{' '}
          {master ? master + ' master' : 'database'}.<br /> Existing{' '}
          {master ? master + 's' : 'records'} will be flagged automatically.
        </span>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: '12px',
            borderRadius: '30px',
            width: '45%',
            [`&.MuiLinearProgress-colorPrimary`]: {
              backgroundColor: '#F1F2F4',
            },
            [`& .MuiLinearProgress-bar1Determinate`]: {
              borderRadius: 5,
              backgroundColor: '#32A7E8',
            },
          }}
        />
        {currentStatus && (
          <span className=" primary-font-semibold seller-font-size-medium">
            Your file is now {_.startCase(_.toLower(currentStatus))}
          </span>
        )}
        <span className="seller-font-size-medium primary-font-semibold">
          {progress}/100%
        </span>
      </div>
    </div>
  );
};
