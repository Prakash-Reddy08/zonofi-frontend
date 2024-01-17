import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  getAppliedFilters,
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useLazyFilterTeamMembersListQuery,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import {
  RadioButton,
  ThemeContext,
  getSelectedFilterIds,
  globalStyles,
} from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { AddChannelMembersHeader } from '../add-channel-members-header/add-channel-members-header';
import { ShareModal } from '@zonofi/seller-components';
import AddChannelMembersTable from '../add-channel-members-table/add-channel-members-table';

export interface IAddChannelMembersModalContentProps {
  onClose: () => void;
  isNewChannel: boolean;
  shareModal?: React.FC;
  setSkipModal: (val: any) => void;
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
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerListSearchQuery();
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [fetchTeamMember, teamMemberResponse] =
    useLazyFilterTeamMembersListQuery();

  useEffect(() => {
    const divisionIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.divisions
    );
    const cfaIds = getSelectedFilterIds(
      appliedFilters,
      ListInputItemOptions.cfa
    );
    if (selectedType === 'customers') {
      fetchCustomers({
        workspaceId: workspaceId,
        divisionIds,
        cfaIds,
        pageNo,
        pageSize,
      });
    } else if (selectedType === 'teamMembers') {
      fetchTeamMember({ workspaceId: workspaceId });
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
            right={['search', 'filter', 'share', 'pagination']}
            iconSize={24}
            search={{}}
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
                  height: 30,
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
          teamMemberList={teamMemberResponse?.data ?? []}
          channelMemberList={channelMemberList}
          setChannelMemberList={setChannelMemberList}
        />
      </div>
    </>
  );
};
