import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetFilterDivisionsQuery,
  ListInputItemOptions,
  getConfigByTableKey,
  useAddChannelMemberMutation,
  useLazyGetCustomerListSearchQuery,
  CustomerData,
  TeamMember,
  getSearchKey,
  getAppliedFilters,
  useLazyFilterTeamMembersListQuery,
  getUser,
  getUserData,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  dispatch,
  clearAppliedFilter,
  updateSearchKey,
  updateSearchActive,
  ChannelCustomer,
  MessageEnvelope,
} from '@zonofi/seller-rtk-store';
import {
  RadioButton,
  TableSkeleton,
  ThemeContext,
  getSelectedFilterIds,
  globalStyles,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';

// import { AddChannelMembersModalContent } from '../add-channel-members-modal-content/add-channel-members-modal-content';
import { SkipModal } from '../skip-modal/skip-modal';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  AppliedSmartFilterView,
  CustomHeader,
  MultiToast,
  MultiToastType,
} from '@zonofi/seller-design-system';
import { AddThreadMembersHeader } from './add-thread-members-header/add-thread-members-header';
import _ from 'lodash';
import AddChannelMembersTable from '../add-channel-members-table/add-channel-members-table';
import { View, Text } from 'react-native';
import AddThreadMembersTable from './add-thread-members-table/add-thread-members-table';

export interface AddThreadMembersProps {
  open: boolean;
  onClose: () => void;
  isNewChannel?: boolean;
  tabSelection: string;
  displayMessage: JSX.Element;
  messageEnvelope: MessageEnvelope;
}

const OPTIONS = [
  { value: 'customers', label: 'Add Customers' },
  //   { value: 'teamMembers', label: 'Add Team Members' },
];

enum Alphabets {
  'A-C' = 'a-c',
  'D-F' = 'd-f',
  'G-I' = 'g-i',
  'J-L' = 'j-l',
  'M-P' = 'm-p',
  'Q-S' = 'q-s',
  'T-V' = 't-v',
  'W-Z' = 'w-z',
}
enum View_ {
  NOT_ADDED = 'notAdded',
  ADDED = 'alreadyAdded',
}

export const AddThreadMembers: React.FC<AddThreadMembersProps> = ({
  open,
  onClose,
  //   isNewThread = false,
  tabSelection,
  displayMessage,
  messageEnvelope,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDivisions] = useLazyGetFilterDivisionsQuery();
  const [fetchCfa] = useLazyGetAllLocationsQuery();
  const [skipModal, setSkipModal] = React.useState<boolean>(false);
  const [selectedType, setSelectedType] = React.useState<string>('customers');

  const currentChannel = useAppSelector(getCurrentChannel);

  const { theme } = useContext(ThemeContext);

  React.useEffect(() => {
    fetchDivisions({ workspaceId, dispatchFilter: true });
    fetchCfa({ workspaceId });
  }, [workspaceId]);

  React.useState<string>('customers');
  const customersConfig = useAppSelector(getConfigByTableKey('commsCustomers'));
  const teamConfig = useAppSelector(getConfigByTableKey('commsTeamMembers'));
  const [channelMemberList, setChannelMemberList] = useState<string[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [addChannelMember, addResponse] = useAddChannelMemberMutation();
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerListSearchQuery();
  const [fetchCustomerFilters, customerFiltersResponse] =
    useLazyGetCustomerListSearchQuery();
  const [isCustomPagination, setIsCustomPagination] = useState(false);

  const [filteredCustomersList, setFilterdCustomersList] = useState<
    ChannelCustomer[]
  >([]);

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

  const appliedFilters = useAppSelector(getAppliedFilters);

  const [fetchTeamMember, teamMemberResponse] =
    useLazyFilterTeamMembersListQuery();

  const userId = useAppSelector(getUser).id;
  const inviteId = useAppSelector(getUserData)?.inviteId;
  const channel = useAppSelector(getCurrentChannel);
  const sellerWorkspaceId = useAppSelector(
    getPrincipalWorkspaceDetails
  )?.sellerId;

  //   React.useEffect(() => {
  //     if (props.tabSelection) {
  //       setSelectedType(props.tabSelection);
  //     }
  //   }, [props.tabSelection]);

  React.useEffect(() => {
    setSelectedIds([]);
  }, [selectedType]);

  useEffect(() => {
    // if (customersResponse?.data && customersResponse?.isSuccess) {
    //   if (!_.isUndefined(viewId) || !_.isUndefined(alphabetsId)) {
    //     setFilters(customersResponse?.data?.customers ?? []);
    //   } else {
    setFilterdCustomersList(currentChannel?.channelMembers?.customers ?? []);
    // }
    // }
  }, [currentChannel]);

  useEffect(() => {
    if (selectedType === 'customers') {
      // fetchCustomersList();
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

  //   useEffect(() => {
  //     if (addResponse?.isSuccess) {
  //       const members = selectedIds?.map((id) => ({
  //         inviteId: id,
  //       }));
  //       let updateMembers: ChannelMembers = {
  //         customers: selectedType === 'customers' ? members : [],
  //         teamMembers: selectedType === 'teamMembers' ? members : [],
  //       };
  //       if (channel.channelMembers) {
  //         const existingMembers = channel.channelMembers;
  //         const { customers, teamMembers } = existingMembers;
  //         updateMembers = {
  //           customers: [...updateMembers.customers, ...customers],
  //           teamMembers: [...updateMembers.teamMembers, ...teamMembers],
  //         };
  //       }
  //       setChannelMemberList((prev) => [...prev, ...selectedIds]);
  //       dispatch(
  //         upsertChannel({
  //           ...channel,
  //           channelMembers: updateMembers,
  //         })
  //       );
  //       setSelectedIds([]);
  //     }
  //   }, [addResponse]);

  return (
    <Modal
      show={open}
      fullscreen
      centered
      style={{
        ...globalStyles.modalBackdrop,
      }}
    >
      <div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flex1,
            ...globalStyles.flexColumn,
            ...globalStyles.posAbsolute,
            ...globalStyles.posBottom0,
            ...globalStyles.posTop0,
            ...globalStyles.posRight0,
            ...globalStyles.p32,
            left: window.innerWidth * 0.25,
            background: theme.primary,
            zIndex: -1,
          }}
        >
          <AddThreadMembersHeader onClose={onClose} />
          {displayMessage}
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flex1,
              ...globalStyles.flexColumn,
              borderRadius: 4,
              border: '1px solid #DFE0E0',
              overflow: 'scroll',
              marginTop: 24,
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
                right={[]}
                iconSize={27}
                extraJSXElements={[
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexRowAlCenter,
                      height: 35,
                    }}
                  >
                    {OPTIONS.map(({ value, label }) => (
                      <div style={{ ...globalStyles.pR16 }}>
                        <RadioButton
                          text={label}
                          isSelected={selectedType === value}
                          onPress={() => setSelectedType(value)}
                          size={20}
                        />
                      </div>
                    ))}
                  </div>,
                ]}
              />
              {/* <AppliedSmartFilterView /> */}
            </div>
            {filteredCustomersList.length === 0 ? (
              <View
                style={{
                  height: '72vh',
                  ...globalStyles.flexRowAlCenterJcCenter,
                }}
              >
                <Text
                  style={{
                    ...theme.fontConfig.regular,
                    color: theme.text.primary,
                    fontSize: 16,
                  }}
                >
                  No Results Found.
                </Text>
              </View>
            ) : (
              <AddThreadMembersTable
                // @ts-ignore
                columnConfig={
                  selectedType === 'customers' ? customersConfig : teamConfig
                }
                type={selectedType}
                customersList={filteredCustomersList ?? []}
                teamMemberList={filteredTeamMembers ?? []}
                channelMemberList={channelMemberList}
                setChannelMemberList={setChannelMemberList}
                setSelectedIds={setSelectedIds}
                selectedIds={selectedIds}
                handleNavigate={() => {}}
                messageEnvelope={messageEnvelope}
              />
            )}
          </div>
          {/* <AddThreadMembersModalContent
            onClose={onClose}
            isNewChannel={isNewChannel}
            shareModal={ShareModal}
            setSkipModal={setSkipModal}
            tabSelection={tabSelection}
          /> */}
        </div>
      </div>
    </Modal>
  );
};

export default AddThreadMembers;
