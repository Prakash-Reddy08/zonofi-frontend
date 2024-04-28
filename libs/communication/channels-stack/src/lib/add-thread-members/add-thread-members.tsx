import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllLocationsQuery,
  useLazyGetFilterDivisionsQuery,
  getConfigByTableKey,
  TeamMember,
  getAppliedFilters,
  useLazyFilterTeamMembersListQuery,
  getCurrentChannel,
  ChannelCustomer,
  MessageEnvelope,
} from '@zonofi/seller-rtk-store';
import { RadioButton, ThemeContext, globalStyles } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AddThreadMembersHeader } from './add-thread-members-header/add-thread-members-header';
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

export const AddThreadMembers: React.FC<AddThreadMembersProps> = ({
  open,
  onClose,
  displayMessage,
  messageEnvelope,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDivisions] = useLazyGetFilterDivisionsQuery();
  const [fetchCfa] = useLazyGetAllLocationsQuery();
  const [selectedType, setSelectedType] = React.useState<string>('customers');

  const currentChannel = useAppSelector(getCurrentChannel);

  const { theme } = useContext(ThemeContext);

  React.useEffect(() => {
    fetchDivisions({ workspaceId, dispatchFilter: true });
    // fetchCfa({ workspaceId });
  }, [workspaceId]);

  React.useState<string>('customers');
  const customersConfig = useAppSelector(getConfigByTableKey('commsCustomers'));
  const teamConfig = useAppSelector(getConfigByTableKey('commsTeamMembers'));
  const [channelMemberList, setChannelMemberList] = useState<string[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [filteredCustomersList, setFilterdCustomersList] = useState<
    ChannelCustomer[]
  >([]);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [filteredTeamMembers, setFilteredTeamMembers] = useState<TeamMember[]>(
    []
  );

  const appliedFilters = useAppSelector(getAppliedFilters);

  const [fetchTeamMember] = useLazyFilterTeamMembersListQuery();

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
    setFilterdCustomersList(currentChannel?.customers ?? []);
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
            overflow: 'scroll',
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
                    {OPTIONS.map(({ value, label }, index) => (
                      <div style={{ ...globalStyles.pR16 }} key={index}>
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
                // @ts-ignore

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
        </div>
      </div>
    </Modal>
  );
};

export default AddThreadMembers;
