import { useEffect, useState } from 'react';
import {
  DispatchListDetailsRes,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDispatchNoteDetailsQuery,
} from '@zonofi/zono-money-store';
import { useParams } from 'react-router-dom';

export const useDispatchNoteDetails = () => {
  const { dispatchNoteId } = useParams();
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

  return {
    dispatchNoteDetails,
    isLoading: dispatchNoteDetailsRes.isLoading,
    error: dispatchNoteDetailsRes.error,
  };
};
