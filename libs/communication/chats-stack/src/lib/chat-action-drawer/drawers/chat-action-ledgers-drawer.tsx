import React, { useEffect, useMemo, useState } from 'react';
import { ChatDrawer } from './chat-drawer';
import { ChatActionType, MessageType } from '@zonofi/shared';
import {
  SchemeListMessage,
  useAppSelector,
  Scheme,
  dispatch,
  updateChatActionDrawer,
  getChatActionDrawer,
  useGetCustomerLedgerMutation,
  getWorkspaceId,
  getCurrentChannel,
  PartyAccountBook,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { ChatActionLedgerCard } from '../cards/chat-action-ledger-card';
import { GenericChatDrawer } from './chat-drawer-generic';

interface ChatActionSchemesDrawerProps {
  publishMessage: (
    type: MessageType,
    data: SchemeListMessage[],
    text?: string
  ) => void;
}

export const ChatActionsLedgersDrawer: React.FC<
  ChatActionSchemesDrawerProps
> = ({ publishMessage }) => {
  const [listOptions, setListOptions] = useState<PartyAccountBook[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<PartyAccountBook[]>(
    []
  );
  const [note, setNote] = useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const currentChannel = useAppSelector(getCurrentChannel);

  const [fetchCustomerLedgers, fetchCustomerLedgersResponse] =
    useGetCustomerLedgerMutation();

  /// CALENDAR VARIABLES
  const currentDate = new Date(moment().format());
  const addDays = (date: Date) => {
    const date_ = new Date(date);
    return date_.setDate(date_.getDate() + 1);
  };
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(addDays(currentDate)),
  };
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);

  // Get LIST DATA

  useEffect(() => {
    if (actionDrawer?.open) {
      fetchCustomerLedgers({
        sellerWorkspaceId: workspaceId,
        inviteId: currentChannel?.customerId,
        startDate: moment(dateSelectionRange.startDate).format('YYYY-MM-DD'),
        endDate: moment(dateSelectionRange.endDate).format('YYYY-MM-DD'),
        pageNo: 1,
        pageSize: 20,
        sortDirection: 'DESC',
      });
    }
  }, [actionDrawer?.open, searchKey, dateSelectionRange]);

  useEffect(() => {
    if (
      fetchCustomerLedgersResponse?.isSuccess &&
      fetchCustomerLedgersResponse?.data
    ) {
      setListOptions(fetchCustomerLedgersResponse?.data?.partyAccountBook);
    }
  }, [fetchCustomerLedgersResponse]);

  const onCloseLedgerDrawer = () => {
    setSelectedOptions([]);
    setNote('');
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        orderId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };

  return (
    <GenericChatDrawer
      isOpen={actionDrawer?.open}
      onCloseDrawer={onCloseLedgerDrawer}
      search={{
        searchKey,
        onSearch: (text) => setSearchKey(text),
        placeholder: 'Search Ledger',
        suggestions: [],
      }}
      headingText={actionDrawer?.type}
      list={listOptions}
      selectedOptions={selectedOptions}
      renderItem={(item, isSelected, isReview) => (
        <ChatActionLedgerCard ledger={item} />
      )}
      actionNote={note}
      setActionNote={setNote}
      publishMessage={() => {
        // publishMessage(MessageType.SCHEME_LIST, messageData, note);
        onCloseLedgerDrawer();
      }}
      isLoading={fetchCustomerLedgersResponse?.isLoading}
      emptyStateMessage={'No Ledgers to list'}
      isLedgerDrawer={true}
      calendar={{
        dateSelectionRange: dateSelectionRange,
        setDateSelectionRange: setDateSelectionRange,
      }}
    />
  );
};
