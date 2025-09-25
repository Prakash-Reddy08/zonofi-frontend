import React, { useEffect, useState } from 'react';
import './grow-customer-notes-tab.scss';
import {
  ConversationMessage,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInternalNotesQuery,
} from '@zonofi/seller-rtk-store';
import { MessageCard } from '../../../grow-customer-conversations';
import { useSearchParams } from 'react-router-dom';
import { ListSkeleton } from '../../../components';

export const GrowCustomerNotes: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params.get('id') ?? '';

  const [notes, setNotes] = useState<ConversationMessage[]>(
    [] as ConversationMessage[]
  );

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchInternalNotes, fetchInternalNotesApiResponse] =
    useLazyGetInternalNotesQuery();

  useEffect(() => {
    fetchInternalNotes({ customerId, workspaceId });
  }, [customerId]);

  useEffect(() => {
    if (
      fetchInternalNotesApiResponse?.isSuccess &&
      fetchInternalNotesApiResponse?.data
    ) {
      const internalNotesData = (fetchInternalNotesApiResponse?.data?.data ||
        []) as ConversationMessage[];

      setNotes(internalNotesData);
    }
  }, [fetchInternalNotesApiResponse]);

  return (
    <div className="grow-customer-notes">
      {fetchInternalNotesApiResponse?.isLoading ||
      fetchInternalNotesApiResponse?.isFetching ? (
        <>
          <ListSkeleton />
          <ListSkeleton />
          <ListSkeleton />
          <ListSkeleton />
        </>
      ) : notes?.length > 0 ? (
        notes?.map(({ pubnubMessage, timetoken, stats }) => (
          <MessageCard
            key={timetoken}
            message={pubnubMessage}
            timetoken={timetoken}
            stats={stats}
            internalNoteMessages={true}
          />
        ))
      ) : (
        'No notes found'
      )}
    </div>
  );
};
