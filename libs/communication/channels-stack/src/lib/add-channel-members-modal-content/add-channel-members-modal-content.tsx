import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  AddChannelMemberRequest,
  ChannelMembers,
  ListInputItemOptions,
  TeamMember,
  addChannelMembers,
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getUser,
  getUserData,
  getWorkspaceId,
  useAddChannelMemberMutation,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  CustomFooter,
  RadioButton,
  ThemeContext,
  getSelectedFilterIds,
  globalStyles,
} from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { AddChannelMembersHeader } from '../add-channel-members-header/add-channel-members-header';
import { Text } from 'react-native';
import AddChannelMembersTable from '../add-channel-members-table/add-channel-members-table';
import Icon from 'react-native-easy-icon';

export interface IAddChannelMembersModalContentProps {
  onClose: () => void;
  isNewChannel: boolean;
  shareModal?: React.FC;
  setSkipModal: (val: any) => void;
  tabSelection?: string;
}
const OPTIONS = [
  { value: 'customers', label: 'Add Customers' },
  { value: 'teamMembers', label: 'Add Team Members' },
];

export const AddChannelMembersModalContent = (
  props: IAddChannelMembersModalContentProps
) => {
  const { theme } = React.useContext(ThemeContext);

  const [selectedType, setSelectedType] = React.useState<string>('customers');
  const customersConfig = useAppSelector(getConfigByTableKey('commsCustomers'));
  const teamConfig = useAppSelector(getConfigByTableKey('commsTeamMembers'));
  const [channelMemberList, setChannelMemberList] = useState<string[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [addChannelMember, addResponse] = useAddChannelMemberMutation();
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerListSearchQuery();
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const [filteredTeamMembers, setFilteredTeamMembers] = useState<TeamMember[]>(
    []
  );
  const searchTerm = useAppSelector(getSearchKey);

  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [fetchTeamMember, teamMemberResponse] =
    useLazyFilterTeamMembersListQuery();

  const userId = useAppSelector(getUser).id;
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const channel = useAppSelector(getCurrentChannel);
  const sellerWorkspaceId = useAppSelector(
    getPrincipalWorkspaceDetails
  )?.sellerId;

  React.useEffect(() => {
    if (props.tabSelection) {
      setSelectedType(props.tabSelection);
    }
  }, [props.tabSelection]);

  React.useEffect(() => {
    setPageNo(1);
    setPageSize(20);
    setSelectedIds([]);
  }, [selectedType]);

  const fetchCustomersList = () => {
    const divisionIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.divisions
    );
    const cfaIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.cfa
    );
    fetchCustomers({
      workspaceId: workspaceId,
      divisionIds,
      cfaIds,
      pageNo,
      pageSize,
      searchKey: searchTerm?.length && searchTerm?.length > 1 ? searchTerm : '',
    });
  };

  useEffect(() => {
    if (teamMemberResponse?.data && teamMemberResponse?.isSuccess) {
      setFilteredTeamMembers(teamMemberResponse?.data);
    }
  }, [teamMemberResponse]);

  useEffect(() => {
    if (selectedType === 'customers') {
      fetchCustomersList();
    } else if (selectedType === 'teamMembers') {
      fetchTeamMember({
        workspaceId: workspaceId,
        includeInactive: true,
        includePendingInvites: false,
      });
    }
  }, [
    workspaceId,
    channelMemberList,
    selectedType,
    appliedFilters,
    pageNo,
    pageSize,
  ]);

  useEffect(() => {
    if (selectedType === 'customers') {
      fetchCustomersList();
    } else {
      if (searchTerm && searchTerm?.length > 1) {
        const filteredList = searchTerm
          ? teamMemberResponse?.data?.filter(
              (x) =>
                x.name
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase().replace(' ', '')) ||
                x.mobile
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase().replace(' ', ''))
            )
          : teamMemberResponse?.data;
        setFilteredTeamMembers(filteredList ?? []);
      } else {
        setFilteredTeamMembers(teamMemberResponse?.data ?? []);
      }
    }
  }, [searchTerm]);

  useEffect(() => {
    if (addResponse?.isSuccess) {
      const members = selectedIds?.map((id) => ({
        inviteId: id,
      }));
      let updateMembers: ChannelMembers = {
        customers: selectedType === 'customers' ? members : [],
        teamMembers: selectedType === 'teamMembers' ? members : [],
      };
      if (channel.channelMembers) {
        const existingMembers = channel.channelMembers;
        const { customers, teamMembers } = existingMembers;
        updateMembers = {
          customers: [...updateMembers.customers, ...customers],
          teamMembers: [...updateMembers.teamMembers, ...teamMembers],
        };
      }
      setChannelMemberList((prev) => [...prev, ...selectedIds]);
      dispatch(
        addChannelMembers({
          channelId: channel.id,
          members: updateMembers,
        })
      );
      setSelectedIds([]);
    }
  }, [addResponse]);

  return (
    <>
      <AddChannelMembersHeader
        onClose={props.onClose}
        isNewChannel={props.isNewChannel}
        openSkipModal={() => {
          props.setSkipModal(true);
        }}
      />
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flex1,
          ...globalStyles.flexColumn,
          borderRadius: 4,
          border: '1px solid #DFE0E0',
          overflow: 'scroll',
        }}
      >
        <div
          style={{
            ...globalStyles.pL16,
            ...globalStyles.pR16,
            ...globalStyles.pT4,
            ...globalStyles.pB4,
            ...globalStyles.pV4,
            zIndex: 100,
          }}
        >
          <CustomHeader
            left={['other']}
            right={
              selectedType === 'customers'
                ? ['search', 'filter', 'share', 'pagination']
                : ['search', 'filter', 'share', 'msg']
            }
            iconSize={20}
            search={{
              placeholderText:
                selectedType === 'customers'
                  ? 'Search by Customer Name, Customer Code, Mobile Number'
                  : 'Search by Name, and Mobile Number',
            }}
            filter={
              selectedType === 'customers'
                ? {
                    listInputItemOptions: [
                      ListInputItemOptions.divisions,
                      ListInputItemOptions.cfa,
                    ],
                  }
                : undefined
            }
            pagination={{
              startRecord: customersResponse?.data?.startRecord ?? 0,
              endRecord: customersResponse?.data?.endRecord ?? 0,
              totalRecords: customersResponse?.data?.totalCount ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                customersResponse?.data?.totalCount ?? 20 / pageSize
              ),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            share={props.shareModal ? <props.shareModal /> : <></>}
            extraJSXElements={[
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  height: 35,
                }}
              >
                {OPTIONS.map(({ value, label }) => (
                  <div style={{ ...globalStyles.pR12 }}>
                    <RadioButton
                      text={label}
                      isSelected={selectedType === value}
                      onPress={() => setSelectedType(value)}
                    />
                  </div>
                ))}
              </div>,
            ]}
            extraMessage={`  Members (${teamMemberResponse?.data?.length ?? 0})`}
          />
          <AppliedSmartFilterView />
        </div>
        <AddChannelMembersTable
          // @ts-ignore
          columnConfig={
            selectedType === 'customers' ? customersConfig : teamConfig
          }
          type={selectedType}
          customersList={customersResponse?.data?.customers ?? []}
          teamMemberList={filteredTeamMembers ?? []}
          channelMemberList={channelMemberList}
          setChannelMemberList={setChannelMemberList}
          setSelectedIds={setSelectedIds}
          selectedIds={selectedIds}
          handleNavigate={() => {}}
        />
      </div>
      {selectedIds?.length > 0 && (
        <CustomFooter
          left={
            <Text
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.bold.fontFamily,
              }}
            >{`${selectedIds.length} ${
              selectedType === 'customers'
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
                const payload: AddChannelMemberRequest = {
                  channelId: channel.id,
                  workspaceId: workspaceId,
                  userId: userId,
                  customerIds: [],
                  memberIds: [],
                  inviteId,
                  sellerWorkspaceId: '',
                };
                selectedType === 'customers'
                  ? addChannelMember({
                      ...payload,
                      customerIds: selectedIds,
                      sellerWorkspaceId:
                        sellerWorkspaceId === ''
                          ? workspaceId
                          : sellerWorkspaceId,
                    })
                  : selectedType === 'teamMembers' &&
                    addChannelMember({
                      ...payload,
                      memberIds: selectedIds,
                      sellerWorkspaceId:
                        sellerWorkspaceId === ''
                          ? workspaceId
                          : sellerWorkspaceId,
                    });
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
              isLoading={addResponse?.isLoading}
            />
          }
        />
      )}
    </>
  );
};
