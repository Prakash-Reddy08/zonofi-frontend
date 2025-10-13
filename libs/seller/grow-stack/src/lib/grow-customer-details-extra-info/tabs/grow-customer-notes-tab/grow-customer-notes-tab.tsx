import React, { useCallback, useEffect, useState } from 'react';
import './grow-customer-notes-tab.scss';
import {
  InternalNoteData,
  InternalNoteLastKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInternalNotesQuery,
} from '@zonofi/seller-rtk-store';
import { MessageCard } from '../../../grow-customer-conversations';
import { useSearchParams } from 'react-router-dom';
import { ListSkeleton } from '../../../components';
import { MessagePayload } from '@zonofi/common';
import { ZoSpinner } from '@zonofi/zo-components';
import { Spinner, SHARED_SVGS, SHARED_PNGS } from '@zonofi/shared';

export const GrowCustomerNotes: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params.get('id') ?? '';

  const [notes, setNotes] = useState<InternalNoteData[]>(
    [] as InternalNoteData[]
  );
  const [paginationKey, setPaginationKey] = useState<InternalNoteLastKey>();

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchInternalNotes, fetchInternalNotesApiResponse] =
    useLazyGetInternalNotesQuery();

  const loadMoreNotes = useCallback(() => {
    fetchInternalNotes({
      customerId,
      workspaceId,
      limit: 5,
      ...(paginationKey && paginationKey),
    });
  }, [paginationKey, customerId]);

  useEffect(() => {
    fetchInternalNotes({
      customerId,
      workspaceId,
      limit: 5,
    });
  }, [customerId]);

  useEffect(() => {
    if (
      fetchInternalNotesApiResponse?.isSuccess &&
      fetchInternalNotesApiResponse?.data
    ) {
      const internalNotesData = (fetchInternalNotesApiResponse?.data?.data
        ?.messages || []) as InternalNoteData[];

      const paginationKeyFromResponse =
        fetchInternalNotesApiResponse?.data?.data?.lastKey;

      setNotes((prev) => [...prev, ...internalNotesData]);
      setPaginationKey(paginationKeyFromResponse);
    }
  }, [fetchInternalNotesApiResponse]);

  return (
    <div className="grow-customer-notes">
      {notes?.length === 0 &&
      (fetchInternalNotesApiResponse?.isLoading ||
        fetchInternalNotesApiResponse?.isFetching) ? (
        <>
          <ListSkeleton />
          <ListSkeleton />
          <ListSkeleton />
          <ListSkeleton />
        </>
      ) : notes?.length > 0 ? (
        <>
          {notes?.map(({ message, timetoken, stats, summary, lastMessage }) => (
            <MessageCard
              key={timetoken}
              message={message as MessagePayload}
              timetoken={timetoken}
              stats={stats}
              internalNoteMessages={true}
              summary={summary ?? lastMessage ?? undefined}
            />
          ))}
          {paginationKey && (
            <button
              type="button"
              onClick={loadMoreNotes}
              className="load-more-button seller-font-size-regular primary-font-semibold"
            >
              {fetchInternalNotesApiResponse?.isLoading ||
              fetchInternalNotesApiResponse?.isFetching ? (
                <Spinner size="small" color="#ffffff" />
              ) : (
                'Load More'
              )}
            </button>
          )}
        </>
      ) : (
        <>
          <div className="seller-font-size-regular noInternalNotes">
            <img
              src={SHARED_PNGS.NoInternalNotesImage}
              alt="selected"
              className="dropdown-check-icon"
            />
            <span className="primary-font-semibold seller-font-size-regular">
              No internal notes added yet
            </span>
          </div>
        </>
      )}
    </div>
  );
};
