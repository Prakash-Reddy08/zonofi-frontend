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

export interface AddThreadMembersProps {
  open: boolean;
  onClose: () => void;
  isNewChannel?: boolean;
  tabSelection: string;
  displayMessage: JSX.Element;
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
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDivisions] = useLazyGetFilterDivisionsQuery();
  const [fetchCfa] = useLazyGetAllLocationsQuery();
  const [skipModal, setSkipModal] = React.useState<boolean>(false);
  const [selectedType, setSelectedType] = React.useState<string>('customers');

  //   const currentChannel = useAppSelector(getCurrentChannel);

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
    CustomerData[]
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
    setPageNo(1);
    setPageSize(20);
    setSelectedIds([]);
  }, [selectedType]);

  const getAlphabetFilters = (key: Alphabets, customerData: CustomerData[]) => {
    const getFilteredList = (list: string[]) =>
      customerData?.filter((item: CustomerData) =>
        list.includes(item?.name ? item?.name[0] : '')
      ) ?? [];
    switch (key) {
      case Alphabets['A-C']:
        return getFilteredList(['a', 'b', 'c', 'A', 'B', 'C']);
      case Alphabets['D-F']:
        return getFilteredList(['d', 'e', 'f', 'D', 'E', 'F']);
      case Alphabets['G-I']:
        return getFilteredList(['g', 'h', 'i', 'G', 'H', 'I']);
      case Alphabets['J-L']:
        return getFilteredList(['j', 'k', 'l', 'J', 'K', 'L']);
      case Alphabets['M-P']:
        return getFilteredList(['m', 'n', 'o', 'p', 'M', 'N', 'O', 'P']);
      case Alphabets['Q-S']:
        return getFilteredList(['q', 'r', 's', 'Q', 'R', 'S']);
      case Alphabets['T-V']:
        return getFilteredList(['t', 'u', 'v', 'T', 'U', 'V']);
      case Alphabets['W-Z']:
        return getFilteredList(['w', 'x', 'y', 'z', 'W', 'X', 'Y', 'Z']);
      default:
        return filteredCustomersList;
    }
  };

  const divisionIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.divisions
  );
  const cfaIds = getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa);

  const viewId = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.view
  )[0];

  const alphabetsId = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.alphabets
  )[0];

  const fetchCustomersList = () => {
    const isAppliedFilter = !_.isUndefined(viewId) || !_.isEmpty(alphabetsId);

    const params = {
      workspaceId: workspaceId,
      divisionIds,
      cfaIds,
    };
    if ((searchTerm?.length && searchTerm?.length > 1) || isAppliedFilter) {
      fetchCustomerFilters({
        ...params,
        searchKey: searchTerm,
        pageSize: customersResponse?.data?.totalCount ?? pageSize,
      });
      setIsCustomPagination(true);
    } else {
      fetchCustomers({
        ...params,
        pageNo,
        pageSize,
        searchKey: '',
      });
      setIsCustomPagination(false);
    }
  };

  useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  useEffect(() => {
    if (teamMemberResponse?.data && teamMemberResponse?.isSuccess) {
      setFilteredTeamMembers(teamMemberResponse?.data);
    }
  }, [teamMemberResponse]);

  const setFilters = (customerData: CustomerData[]) => {
    if (!_.isUndefined(viewId) || !_.isUndefined(alphabetsId)) {
      const filteredList = !_.isUndefined(alphabetsId)
        ? getAlphabetFilters(alphabetsId as Alphabets, customerData)
        : customerData ?? [];
      if (_.isUndefined(viewId)) {
        setFilterdCustomersList(filteredList);
      } else {
        const filteredViewList =
          viewId === View_.ADDED
            ? filteredList?.filter((x) => channelMemberList?.includes(x?.id))
            : filteredList?.filter((x) => !channelMemberList?.includes(x?.id));
        setFilterdCustomersList(filteredViewList);
      }
    }
  };

  useEffect(() => {
    if (customerFiltersResponse?.data && customerFiltersResponse?.isSuccess) {
      if (searchTerm && searchTerm?.length > 1) {
        setFilterdCustomersList(customerFiltersResponse?.data?.customers ?? []);
      } else {
        setFilters(customerFiltersResponse?.data?.customers ?? []);
      }
    }
  }, [customerFiltersResponse]);

  useEffect(() => {
    if (customersResponse?.data && customersResponse?.isSuccess) {
      if (!_.isUndefined(viewId) || !_.isUndefined(alphabetsId)) {
        setFilters(customersResponse?.data?.customers ?? []);
      } else {
        setFilterdCustomersList(customersResponse?.data?.customers ?? []);
      }
    }
  }, [customersResponse]);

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
                right={
                  selectedType === 'customers'
                    ? ['search', 'filter', 'share', 'pagination']
                    : ['search', 'filter', 'share', 'msg']
                }
                iconSize={27}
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
                          ListInputItemOptions.view,
                          ListInputItemOptions.alphabets,
                          ListInputItemOptions.groups,
                          ListInputItemOptions.divisions,
                          ListInputItemOptions.cfa,
                          ListInputItemOptions.cities,
                        ],
                      }
                    : undefined
                }
                // pagination={{
                //   startRecord: isCustomPagination
                //     ? 1
                //     : customersResponse?.data?.startRecord ?? 0,
                //   endRecord: isCustomPagination
                //     ? filteredCustomersList?.length
                //     : customersResponse?.data?.endRecord ?? 0,
                //   totalRecords: isCustomPagination
                //     ? filteredCustomersList?.length
                //     : customersResponse?.data?.totalCount ?? 0,
                //   setPageNo: setPageNo,
                //   pageNo: pageNo,
                //   lastPage: Math.ceil(
                //     (customersResponse?.data?.totalCount ?? 20) / pageSize
                //   ),
                //   pageSize: pageSize,
                //   setPageSize: onSelectPage,
                // }}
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
                // extraMessage={`  Members (${
                //   teamMemberResponse?.data?.length ?? 0
                // })`}
              />
              <AppliedSmartFilterView />
            </div>
            {customersResponse?.isLoading ||
            customerFiltersResponse?.isLoading ||
            teamMemberResponse?.isLoading ? (
              <View style={{ height: '75vh' }}>
                <TableSkeleton columnCount={4} />
              </View>
            ) : (selectedType === 'customers' &&
                _.isEmpty(filteredCustomersList)) ||
              (selectedType === 'teamMembers' &&
                _.isEmpty(filteredTeamMembers)) ? (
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
              <AddChannelMembersTable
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
