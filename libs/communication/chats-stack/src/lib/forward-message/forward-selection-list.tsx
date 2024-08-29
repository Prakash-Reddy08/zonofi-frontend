import { useGetNestedChannelList } from '@zonofi/comms-helpers';
import React, { useEffect, useMemo, useState } from 'react';
import { ForwardChannelList } from './forward-channel-list';
import { RadioButton, ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import _ from 'lodash';
import {
  CustomerData,
  ChannelTypeEnum,
  getAllThreads,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import { ForwardList } from './forward-list';

export type ForwardOptions = 'channel' | 'thread' | 'customer' | 'teamMember';

interface ForwardSelectionListProps {
  selectedIds: string[];
  setSelectedIds: (val: string[]) => void;
  selectedOption: ForwardOptions;
  setSelectedOption: (val: ForwardOptions) => void;
}

export const ForwardSelectionList: React.FC<ForwardSelectionListProps> = ({
  selectedIds,
  setSelectedIds,
  selectedOption,
  setSelectedOption,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const [customerList, setCustomerList] = useState<CustomerData[]>([]);
  const [customerPageSize, setCustomerPageSize] = useState(20);
  const channelsList = useGetNestedChannelList({
    includeWhatsappChannels: true,
  });
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerListSearchQuery();
  const { type: channelType } = currentChannel;
  const threadList = Object.values(useAppSelector(getAllThreads));

  useEffect(() => {
    fetchCustomers({ workspaceId, pageNo: 1, pageSize: customerPageSize });
  }, [customerPageSize]);

  useEffect(() => {
    if (customersResponse?.isSuccess && customersResponse?.data) {
      if (customersResponse?.data?.totalCount === customerPageSize)
        setCustomerList(customersResponse?.data?.customers || []);
      else setCustomerPageSize(customersResponse.data?.totalCount || 0);
    }
  }, [customersResponse]);

  const onItemPress = (id: string) => {
    if (selectedIds.includes(id)) {
      const temp = selectedIds.filter((x) => x !== id);
      setSelectedIds(temp);
    } else {
      const temp = [...selectedIds, id];
      setSelectedIds(temp);
    }
  };

  const OPTIONS: {
    [key: string]: {
      title: string;
      list: string[];
      condition: boolean;
      renderComponent: JSX.Element;
    };
  } = useMemo(
    () => ({
      channel: {
        title: 'Channels',
        list: channelsList
          .filter(({ isFolder }) => !isFolder)
          .map(({ id }) => id),
        condition: channelType === ChannelTypeEnum.CUSTOMER,
        renderComponent: (
          <ForwardChannelList
            list={channelsList}
            selectedChannels={selectedIds}
            onChannelPress={onItemPress}
          />
        ),
      },
      thread: {
        title: 'Threads',
        list: threadList.map(({ id }) => id),
        condition: false,
        renderComponent: (
          <ForwardList
            list={threadList?.map(({ id, channelName }) => ({
              id: id,
              name: channelName || '-',
            }))}
            onItemPress={onItemPress}
            selectedIds={selectedIds}
          />
        ),
      },
      customer: {
        title: 'Customers',
        list: customerList?.map(({ id }) => id),
        condition: channelType === ChannelTypeEnum.CUSTOMERTHREAD,
        renderComponent: (
          <ForwardList
            list={customerList?.map(({ id, companyName }) => ({
              id: id,
              name: companyName || '-',
            }))}
            onItemPress={onItemPress}
            selectedIds={selectedIds}
          />
        ),
      },
      teamMember: {
        title: 'Team Members',
        list: [],
        condition: false,
        renderComponent: (
          <ForwardList
            list={[]}
            onItemPress={onItemPress}
            selectedIds={selectedIds}
          />
        ),
      },
    }),
    [channelsList, channelType, selectedIds, threadList, customerList]
  );

  const requiredOptions = useMemo(() => {
    const options = Object.entries(OPTIONS).filter(([_k, v]) => v.condition);
    return options;
  }, [OPTIONS]);

  useEffect(() => {
    setSelectedOption(requiredOptions?.[0]?.[0] as ForwardOptions);
  }, []);

  return (
    <div className="pn-forward__container">
      <div className="pn-forward__container__options">
        {requiredOptions.map(([key, { title }]) => (
          <RadioButton
            key={key}
            text={title}
            isSelected={selectedOption === key}
            onPress={() => {
              setSelectedOption(key as ForwardOptions);
              setSelectedIds([]);
            }}
          />
        ))}
      </div>
      <div className="pn-forward__message__divider" />
      <div
        className="pn-forward__container__header"
        style={theme.fontConfig.bold}
      >
        {selectedIds.length === 0 ? (
          <COMMS_SVGS.CheckboxUnchecked
            onClick={() => setSelectedIds(OPTIONS[selectedOption].list)}
          />
        ) : selectedIds.length === OPTIONS[selectedOption].list.length ? (
          <COMMS_SVGS.CheckboxChecked
            color={theme.secondary}
            onClick={() => setSelectedIds([])}
          />
        ) : (
          <COMMS_SVGS.CheckboxNeutral
            color={theme.secondary}
            onClick={() => setSelectedIds([])}
          />
        )}
        {`${_.startCase(_.camelCase(selectedOption))} Name`}
      </div>
      <div className="pn-forward__message__divider" />
      {OPTIONS[selectedOption]?.renderComponent}
    </div>
  );
};
