import {
  ALL_ROUTES,
  AllInclusiveTable,
  Button,
  CheckboxNavigate,
  ColumnConfig,
  ColumnKey,
  CustomFooter,
  GradientButton,
  LoadingSpinner,
  MessageType,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useContext, useEffect, useState } from 'react';
import {
  AddChannelMemberRequest,
  ChannelCustomer,
  CreateIssueThread,
  CustomerData,
  MessageEnvelope,
  TeamMember,
  dispatch,
  getChannelMemberRoleLoader,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipalAccount,
  getUser,
  getUserData,
  getWorkspaceId,
  upsertMessage,
  upsertThread,
  useAddChannelMemberMutation,
  useAppSelector,
  useChangeChannelMemberRoleMutation,
  useCreateIssueThreadMutation,
} from '@zonofi/seller-rtk-store';

import { TouchableOpacity, Image, Text } from 'react-native';
import { MenuItem, OutlinedInput, Select } from '@mui/material';
import { style } from 'd3';
import { Spinner } from 'react-bootstrap';
import { AddMemberButton } from '../../add-member-button/add-member-button';
import { AddThreadMemberButton } from '../add-thread-member-button';
import { string } from 'prop-types';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';
import Pubnub from 'pubnub';
import { usePubNub } from 'pubnub-react';
import Icon from 'react-native-easy-icon';
import typescript from 'react-native-svg';

/* eslint-disable-next-line */
export interface AddThreadMembersTableProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  type: string;
  customersList: ChannelCustomer[];
  teamMemberList: TeamMember[];
  channelMemberList: string[];
  setChannelMemberList: (value: React.SetStateAction<string[]>) => void;
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedIds: string[];
  handleNavigate: (id: string) => void;
  messageEnvelope: MessageEnvelope;
}

export const AddThreadMembersTable: React.FC<AddThreadMembersTableProps> = ({
  columnConfig,
  type,
  customersList,
  teamMemberList,
  channelMemberList,
  setChannelMemberList,
  setSelectedIds,
  selectedIds,
  handleNavigate,
  messageEnvelope,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const navigate = useNavigate();

  const { theme } = useContext(ThemeContext);

  const [idOfMemberToBeUpdated, setIdOfMemberToBeUpdated] = useState('');
  const [changeChannelMemberRole, changeChannelMemberRoleResponse] =
    useChangeChannelMemberRoleMutation();
  const channelMemberRoleLoader = useAppSelector(getChannelMemberRoleLoader);
  const sellerWorkspaceId = useAppSelector(
    getPrincipalWorkspaceDetails
  )?.sellerId;

  const pubnub = usePubNub();
  const uuid = pubnub.getUUID();

  const addMember = (id: string) => {
    setThreadMemberList((prev) => [...prev, id]);
  };

  const removeMember = (id: string) => {
    setThreadMemberList((prev) => prev.filter((val) => val !== id));
  };

  const [threadMemberList, setThreadMemberList] = useState<string[]>([]);

  const [createIssue, response] = useCreateIssueThreadMutation();

  useEffect(() => {
    const { message, actions, channel, timetoken } = messageEnvelope;
    if (response.isSuccess) {
      if (!_.isArray(response.data)) {
        const threadId = response.data.id;
        const updatedMessage = {
          ...message,
          sType: message.type,
          type: MessageType.ISSUE,
        };
        pubnub.publish(
          {
            channel: threadId,
            message: updatedMessage,
          },
          () => {
            dispatch(
              upsertThread({
                [threadId]: {
                  latestMessage: message.text || message.type,
                  latestMessageTimeToken: Date.now() + '0000',
                },
              })
            );
            dispatch(
              upsertMessage({
                currentChannel: threadId,
                message: updatedMessage,
                timetoken: Date.now() + '0000',
                publisher: uuid,
              })
            );
          }
        );
        pubnub.addMessageAction({
          channel: channel,
          messageTimetoken: timetoken as string,
          action: { type: 'thread', value: threadId },
        });
      }
      navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
    }
  }, [response]);

  //   useEffect(() => {
  //     const customerIds =
  //       channel.channelMembers?.customers?.map((x) => x.inviteId) || [];
  //     const teamMemberIds =
  //       channel.channelMembers?.teamMembers?.map((x) => x.inviteId) || [];

  //     setThreadMemberList([...customerIds, ...teamMemberIds]);
  //   }, [channel]);

  //   useEffect(() => {
  //     const customerIds =
  //       channel.channelMembers?.customers?.map((x) => x.inviteId) || [];
  //     const teamMemberIds =
  //       channel.channelMembers?.teamMembers?.map((x) => x.inviteId) || [];

  //     setThreadMemberList([...customerIds, ...teamMemberIds]);
  //   }, [channel]);

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === customersList?.length
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      const customerFilterIds = customersList
        ?.filter((item) => !threadMemberList?.includes(item?.inviteId))
        ?.map((y) => y.inviteId);
      const teamMemberFilterIds = teamMemberList
        ?.filter((item) => !threadMemberList?.includes(item?.id))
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

  const renderCheckBoxNavigate = (item: ChannelCustomer | TeamMember) => {
    return (
      <CheckboxNavigate
        //@ts-ignore
        title={item.companyName ?? '-'}
        icon={true}
        //@ts-ignore
        profilePic={item?.profilePic || '-'}
        image={
          <TouchableOpacity
            onPress={() => {
              //@ts-ignore
              selectedIds?.some((id) => id === item?.inviteId)
                ? setSelectedIds(
                    //@ts-ignore
                    selectedIds.filter((id) => id !== item?.inviteId)
                  )
                : //@ts-ignore
                  setSelectedIds([...selectedIds, item.inviteId]);
            }}
            style={{
              paddingRight: 10,
              paddingLeft: 5,
            }}
            //@ts-ignore
            disabled={channelMemberList?.includes(item?.inviteId)}
          >
            <Image
              source={{
                //@ts-ignore
                uri: channelMemberList?.includes(item?.inviteId)
                  ? SHARED_SVGS.ChechBoxGreySVG
                  : //@ts-ignore
                  selectedIds.some((id) => id === item?.inviteId)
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
          //   handleNavigate(item?.id);
        }}
      />
    );
  };
  const names = [
    { name: 'Admin', value: 'admin' },
    { name: 'Member', value: 'member' },
  ];

  const workspaceId = useAppSelector(getWorkspaceId);
  const userId = useAppSelector(getUser).id;
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const handleChangeMemberRole = (roleSlug: string, memberId: string) => {
    const addPayload: AddChannelMemberRequest = {
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: userId,
      customerIds: [],
      members: [],
      inviteId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    };

    setIdOfMemberToBeUpdated(memberId);

    changeChannelMemberRole({
      ...addPayload,
      members: [{ id: memberId, role: roleSlug }],
    });
  };

  const getRowCellDataMap = () => {
    if (type === 'customers') {
      return customersList?.map((item: ChannelCustomer) => {
        return {
          customerName: renderCheckBoxNavigate(item),
          customerCode: item.distributorCode,
          city: item.cityName || '-',
          state: item.stateName,
          added: (
            <AddThreadMemberButton
              memberId={item?.inviteId}
              type="customers"
              isDisabled={selectedIds?.includes(item?.inviteId)}
              memberList={threadMemberList}
              addMember={addMember}
              removeMember={removeMember}
              messageEnvelope={messageEnvelope}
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
          role: (
            <Select
              displayEmpty
              disabled={
                channel.channelMembers?.teamMembers?.find(
                  (tm) => tm.inviteId === item.id
                )?.role !== null &&
                !channel.channelMembers?.teamMembers?.find(
                  (tm) => tm.inviteId === item.id
                )?.role
              }
              value={
                channel.channelMembers?.teamMembers?.find(
                  (tm) => tm.inviteId === item.id
                )?.role === 'ADMIN'
                  ? 'admin'
                  : 'member'
              }
              onChange={(e) => {
                handleChangeMemberRole(e.target.value, item.id);
              }}
              SelectDisplayProps={{
                style: {
                  width: '150px',
                  backgroundColor: '#F7F7F7',
                  padding: '6px 8px 6px 8px',
                },
              }}
              placeholder="Role"
              inputProps={{ 'aria-label': 'Without label' }}
            >
              {names.map((roleOption) => (
                <MenuItem key={roleOption.name} value={roleOption.value}>
                  {
                    // changeChannelMemberRoleResponse.isLoading ||
                    channelMemberRoleLoader &&
                    item.id === idOfMemberToBeUpdated ? (
                      <>
                        {' '}
                        Updating <Spinner style={{ marginLeft: 4 }} />
                      </>
                    ) : (
                      <>{roleOption.name}</>
                    )
                  }
                </MenuItem>
              ))}
            </Select>
          ),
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

  const addPayload: CreateIssueThread = {
    message: messageEnvelope.message.text || messageEnvelope.message.type,
    messageId: messageEnvelope.message._id,
    channelId: messageEnvelope.channel || '',
    sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
  };

  return (
    <>
      {' '}
      <AllInclusiveTable columns={columns} data={getRowCellDataMap()} />
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-end',
          width: '100%',
          marginTop: '16px',
          marginBottom: 40,
        }}
      >
        <div
          style={{ cursor: 'pointer', marginRight: 24 }}
          onClick={() =>
            createIssue({
              ...addPayload,
              customerInviteIds: threadMemberList,
            })
          }
        >
          <GradientButton
            text={
              response.isLoading ? (
                <>
                  <LoadingSpinner color="white" size={6} /> Starting{' '}
                </>
              ) : (
                'Start Thread'
              )
            }
          ></GradientButton>
        </div>
      </div>
      <div>
        {selectedIds?.length > 0 && (
          <CustomFooter
            left={
              <Text
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >{`${selectedIds.length} ${
                type === 'customers'
                  ? selectedIds?.length > 1
                    ? 'Customers'
                    : 'Customer'
                  : selectedIds?.length > 1
                  ? 'Team Members'
                  : 'Team Member'
              } Selected`}</Text>
            }
            width={'94.7%'}
            right={
              <Button
                variant={'gradient'}
                text={'+ Add'}
                onPress={() => {
                  setThreadMemberList((prev) => [...prev, ...selectedIds]);
                }}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    color: '#fff',
                    fontSize: 15,
                  },
                ]}
                style={{
                  paddingVertical: 10,
                  borderRadius: 10,
                  paddingHorizontal: 15,
                }}
                icon={
                  <Icon
                    type={'font-awesome'}
                    name={'arrow-circle-right'}
                    color={'white'}
                    size={16}
                    style={{ marginLeft: 8, marginTop: 3 }}
                  />
                }
                isLoading={response?.isLoading}
              />
            }
          />
        )}
      </div>{' '}
    </>
  );
};

export default AddThreadMembersTable;
