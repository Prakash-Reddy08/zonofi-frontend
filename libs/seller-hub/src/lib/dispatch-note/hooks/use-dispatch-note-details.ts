import { useCallback, useEffect, useState } from 'react';
import {
  DispatchListDetailsRes,
  getExtraDetails,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDispatchNoteDetailsQuery,
} from '@zonofi/zono-money-store';
import { useParams } from 'react-router-dom';
import { createBlobObj, handleDownload } from '../../helper';
import { isEmpty } from 'lodash';

export const useDispatchNoteDetails = () => {
  const { dispatchNoteId } = useParams();
  const customerDetails = useAppSelector(getExtraDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [dispatchNoteDetails, setDispatchNoteDetails] =
    useState<DispatchListDetailsRes>();

  const [getDispatchNoteDetailsApi, dispatchNoteDetailsRes] =
    useLazyGetDispatchNoteDetailsQuery();

  useEffect(() => {
    if (!dispatchNoteDetails && dispatchNoteId) {
      getDispatchNoteDetailsApi({
        workspaceId,
        dispatchId: dispatchNoteId,
      });
    }
  }, [dispatchNoteDetails]);

  useEffect(() => {
    if (dispatchNoteDetailsRes.isSuccess && dispatchNoteDetailsRes.data) {
      setDispatchNoteDetails(dispatchNoteDetailsRes.data);
    }
  }, [dispatchNoteDetailsRes]);

  const handleDownloadDispatchDetails = useCallback(async () => {
    const url = (
      dispatchNoteDetails?.docs as unknown as { url?: string }[]
    )?.[0]?.url;

    if (url) {
      const blobObj = await createBlobObj(url);
      const fileType = blobObj?.type;
      const fileName = `${customerDetails?.customerName ?? ''}_dispatch_details.${fileType?.split('/')[1]}`;
      if (blobObj) {
        handleDownload(blobObj, fileName);
      }
    }
  }, [customerDetails, dispatchNoteDetails?.docs]);

  return {
    dispatchNoteDetails,
    isLoading: dispatchNoteDetailsRes.isLoading,
    error: dispatchNoteDetailsRes.error,
    handleDownloadDispatchDetails,
    hideDownload: isEmpty(dispatchNoteDetails?.docs),
  };
};
