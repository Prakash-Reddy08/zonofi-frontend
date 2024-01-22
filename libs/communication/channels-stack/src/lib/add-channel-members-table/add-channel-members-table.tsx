import {
  AllInclusiveTable,
  CheckboxNavigate,
  ColumnConfig,
  ColumnKey,
  SHARED_SVGS,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useEffect } from 'react';
import {
  CustomerData,
  TeamMember,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { AddMemberButton } from '../add-member-button/add-member-button';
import { TouchableOpacity, Image } from 'react-native';

/* eslint-disable-next-line */
export interface AddChannelMembersTableProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  type: string;
  customersList: CustomerData[];
  teamMemberList: TeamMember[];
  channelMemberList: string[];
  setChannelMemberList: (value: React.SetStateAction<string[]>) => void;
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedIds: string[];
  handleNavigate: (id: string) => void;
}

export const AddChannelMembersTable: React.FC<AddChannelMembersTableProps> = ({
  columnConfig,
  type,
  customersList,
  teamMemberList,
  channelMemberList,
  setChannelMemberList,
  setSelectedIds,
  selectedIds,
  handleNavigate,
}) => {
  const channel = useAppSelector(getCurrentChannel);

  const addMember = (id: string) => {
    setChannelMemberList((prev) => [...prev, id]);
  };

  const removeMember = (id: string) => {
    setChannelMemberList((prev) => prev.filter((val) => val !== id));
  };

  useEffect(() => {
    const customerIds =
      channel.channelMembers?.customers?.map((x) => x.inviteId) || [];
    const teamMemberIds =
      channel.channelMembers?.teamMembers?.map((x) => x.inviteId) || [];

    setChannelMemberList([...customerIds, ...teamMemberIds]);
  }, [channel]);

  useEffect(() => {
    const customerIds =
      channel.channelMembers?.customers?.map((x) => x.inviteId) || [];
    const teamMemberIds =
      channel.channelMembers?.teamMembers?.map((x) => x.inviteId) || [];

    setChannelMemberList([...customerIds, ...teamMemberIds]);
  }, [channel]);

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === customersList?.length
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      const customerFilterIds = customersList
        ?.filter((item) => !channelMemberList?.includes(item?.id))
        ?.map((y) => y.id);
      const teamMemberFilterIds = teamMemberList
        ?.filter((item) => !channelMemberList?.includes(item?.id))
        ?.map((y) => y.id);

      if (type === 'customers') {
        if (selectedIds?.length === customerFilterIds?.length) {
          setSelectedIds([]);
        } else {
          setSelectedIds(customerFilterIds);
        }
      } else {
        if (selectedIds?.length === teamMemberFilterIds?.length) {
          setSelectedIds([]);
        } else {
          setSelectedIds(teamMemberFilterIds);
        }
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const renderCheckBoxNavigate = (item: CustomerData | TeamMember) => {
    return (
      <CheckboxNavigate
        title={item?.name ?? '-'}
        icon={true}
        profilePic={item?.profilePic}
        image={
          <TouchableOpacity
            onPress={() => {
              selectedIds?.some((id) => id === item?.id)
                ? setSelectedIds(selectedIds.filter((id) => id !== item?.id))
                : setSelectedIds([...selectedIds, item.id]);
            }}
            style={{
              paddingRight: 10,
              paddingLeft: 5,
            }}
            disabled={channelMemberList?.includes(item?.id)}
          >
            <Image
              source={{
                uri: channelMemberList?.includes(item?.id)
                  ? SHARED_SVGS.ChechBoxGreySVG
                  : selectedIds.some((id) => id === item.id)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.CheckBoxDefault,
              }}
              style={{
                height: 15,
                width: 15,
              }}
            />
          </TouchableOpacity>
        }
        textOverflowLimit={16}
        isHyperLink={true}
        navigate={() => {
          handleNavigate(item?.id);
        }}
      />
    );
  };

  const getRowCellDataMap = () => {
    if (type === 'customers') {
      return customersList?.map((item: CustomerData) => {
        return {
          customerName: renderCheckBoxNavigate(item),
          customerCode: item.distributorCode,
          city: item.cityName,
          state: item.stateName,
          added: (
            <AddMemberButton
              memberId={item?.id}
              type="customers"
              isDisabled={selectedIds?.includes(item?.id)}
              memberList={channelMemberList}
              addMember={addMember}
              removeMember={removeMember}
            />
          ),
        };
      });
    } else if (type === 'teamMembers') {
      return teamMemberList.map((item: TeamMember) => {
        return {
          teamMemberName: renderCheckBoxNavigate(item),
          type: item?.teamMemberRole?.map((x) => x?.title).join(', '),
          mobile: item?.mobile,
          status: item?.isActive ? 'Active' : 'Inactive',
          added: (
            <AddMemberButton
              memberId={item?.id}
              type="teamMembers"
              isDisabled={selectedIds?.includes(item?.id)}
              memberList={channelMemberList}
              addMember={addMember}
              removeMember={removeMember}
            />
          ),
        };
      });
    }
    return [];
  };

  return <AllInclusiveTable columns={columns} data={getRowCellDataMap()} />;
};

export default AddChannelMembersTable;
