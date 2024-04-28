import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  AddChannelMemberRequest,
  CustomerData,
  TeamMember,
  upsertChannel,
  clearAppliedFilter,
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
  updateSearchKey,
  updateSearchActive,
  addListInputItems,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  ColumnConfig,
  CustomFooter,
  ListInputItemOptions,
  RadioButton,
  TableSkeleton,
  ThemeContext,
  getSelectedFilterIds,
  globalStyles,
} from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { AddChannelMembersHeader } from '../add-channel-members-header/add-channel-members-header';
import { Text, View } from 'react-native';
import AddChannelMembersTable from '../add-channel-members-table/add-channel-members-table';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { ShareModal } from '../share-modal/share-modal';

export interface IAddChannelMembersModalContentProps {
  onClose: () => void;
  isNewChannel: boolean;
  setSkipModal: (val: any) => void;
  tabSelection?: string;
}
const OPTIONS = [
  { value: 'customers', label: 'Add Customers' },
  { value: 'teamMembers', label: 'Add Team Members' },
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

export const AddChannelMembersModalContent = (
  props: IAddChannelMembersModalContentProps
) => {
  const { theme } = React.useContext(ThemeContext);

  const [selectedType, setSelectedType] = React.useState<string>('customers');
  const customersConfig = useAppSelector(getConfigByTableKey('commsCustomers'));
  const teamConfig = useAppSelector(getConfigByTableKey('commsTeamMembers'));
  const loggedInUser = useGetLoggedInUserType();

  const [channelMemberList, setChannelMemberList] = useState<string[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [addChannelMember, addResponse] = useAddChannelMemberMutation();
  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerListSearchQuery();
  const [fetchCustomerFilters, customerFiltersResponse] =
    useLazyGetCustomerListSearchQuery();
  const [fetchCities, citiesResponse] = useLazyGetCustomerListSearchQuery();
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

  const newTeamConfig: Record<any, ColumnConfig> = {};
  if (loggedInUser === 'distributor') {
    const configKeys = Object.keys(teamConfig || {});
    configKeys.forEach((item) => {
      if (item !== 'role' && teamConfig) {
        newTeamConfig[item] = teamConfig[item];
      }
    });
  }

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

  React.useEffect(() => {
    fetchCities({ workspaceId: workspaceId, searchKey: '' });
  }, []);

  React.useEffect(() => {
    if (citiesResponse?.isSuccess && citiesResponse?.data) {
      const cities = citiesResponse?.data?.customers
        ?.filter((x) => x?.cityName && x?.cityName)
        ?.map((x) => x?.cityName ?? '')
        ?.filter((item, index, array) => array.indexOf(item) === index);
      const cityNames =
        cities?.map((x) => ({
          id: x ?? '',
          value: x ?? '',
          selected: false,
          eitherOr: false,
        })) ?? [];

      dispatch(
        addListInputItems({
          key: ListInputItemOptions.cities,
          inputItems: cityNames,
        })
      );
    }
  }, [citiesResponse]);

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

  const cityIds = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.cities
  );

  const viewId = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.view
  )[0];

  const alphabetsId = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.alphabets
  )[0];

  const fetchCustomersList = () => {
    const isAppliedFilter =
      !_.isUndefined(viewId) ||
      !_.isUndefined(alphabetsId) ||
      !_.isEmpty(cityIds);

    const params = {
      workspaceId: workspaceId,
      divisionIds,
      cfaIds,
      onboardingStatus: 'A',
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
    if (teamMemberResponse?.isSuccess) {
      const data = teamMemberResponse?.data?.filter(
        (i) => i?.userId !== userId
      );
      setFilteredTeamMembers(data);
    }
  }, [teamMemberResponse?.isSuccess]);

  const getFilteredViewList = (customerData: CustomerData[]) => {
    const filteredViewList =
      viewId === View_.ADDED
        ? customerData?.filter((x) => channelMemberList?.includes(x?.id))
        : customerData?.filter((x) => !channelMemberList?.includes(x?.id));
    return filteredViewList;
  };

  const getFilteredAlphabetsList = (customerData: CustomerData[]) => {
    return getAlphabetFilters(alphabetsId as Alphabets, customerData);
  };

  const getFilteredCitiesList = (customerData: CustomerData[]) => {
    return customerData?.filter((x) => cityIds?.includes(x?.cityName ?? '$$'));
  };

  const setFilters = (customerData: CustomerData[]) => {
    let filteredList: CustomerData[] = [];
    if (
      !_.isUndefined(viewId) &&
      !_.isUndefined(alphabetsId) &&
      !_.isEmpty(cityIds)
    ) {
      filteredList = getFilteredCitiesList(
        getFilteredViewList(getFilteredAlphabetsList(customerData))
      );
    } else if (
      _.isUndefined(viewId) &&
      !_.isUndefined(alphabetsId) &&
      !_.isEmpty(cityIds)
    ) {
      filteredList = getFilteredCitiesList(
        getFilteredAlphabetsList(customerData)
      );
    } else if (
      _.isUndefined(alphabetsId) &&
      !_.isUndefined(viewId) &&
      !_.isEmpty(cityIds)
    ) {
      filteredList = getFilteredCitiesList(getFilteredViewList(customerData));
    } else if (
      _.isEmpty(cityIds) &&
      !_.isUndefined(viewId) &&
      !_.isUndefined(alphabetsId)
    ) {
      filteredList = getFilteredViewList(
        getFilteredAlphabetsList(customerData)
      );
    } else if (!_.isUndefined(alphabetsId)) {
      filteredList = getFilteredAlphabetsList(customerData);
    } else if (!_.isEmpty(cityIds)) {
      filteredList = getFilteredCitiesList(customerData);
    } else if (!_.isUndefined(viewId)) {
      filteredList = getFilteredViewList(customerData);
    }
    setFilterdCustomersList(filteredList);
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
      if (
        !_.isUndefined(viewId) ||
        !_.isUndefined(alphabetsId) ||
        !_.isEmpty(cityIds)
      ) {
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
        includeInactive: false,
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
        const data = teamMemberResponse?.data?.filter(
          (i) => i?.userId !== userId
        );
        const filteredList = searchTerm
          ? data?.filter(
              (x) =>
                x.name
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase().replace(' ', '')) ||
                x.mobile
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase().replace(' ', ''))
            )
          : data;
        setFilteredTeamMembers(filteredList ?? []);
      } else {
        const data = teamMemberResponse?.data?.filter(
          (i) => i?.userId !== userId
        );
        setFilteredTeamMembers(data ?? []);
      }
    }
  }, [searchTerm]);

  useEffect(() => {
    if (addResponse?.isSuccess) {
      const members = selectedIds?.map((id) => ({
        inviteId: id,
      }));
      const { customers, teamMembers } = channel;
      setChannelMemberList((prev) => [...prev, ...selectedIds]);
      dispatch(
        upsertChannel({
          [channel.id]: {
            customers: [
              ...(selectedType === 'customers' ? members : []),
              ...(customers || []),
            ],
            teamMembers: [
              ...(selectedType === 'teamMembers' ? members : []),
              ...(teamMembers || []),
            ],
          },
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
            iconSize={27}
            search={{
              placeholderText:
                selectedType === 'customers'
                  ? 'Search by Customer Name, Customer Code, Mobile Number'
                  : 'Search by Name, and Mobile Number',
            }}
            // filter={
            //   selectedType === 'customers'
            //     ? {
            //         listInputItemOptions: [
            //           ListInputItemOptions.view,
            //           ListInputItemOptions.alphabets,
            //           ListInputItemOptions.divisions,
            //           ListInputItemOptions.cfa,
            //           ListInputItemOptions.cities,
            //         ],
            //       }
            //     : undefined
            // }
            pagination={{
              startRecord: isCustomPagination
                ? 1
                : customersResponse?.data?.startRecord ?? 0,
              endRecord: isCustomPagination
                ? filteredCustomersList?.length
                : customersResponse?.data?.endRecord ?? 0,
              totalRecords: isCustomPagination
                ? filteredCustomersList?.length
                : customersResponse?.data?.totalCount ?? 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                (customersResponse?.data?.totalCount ?? 20) / pageSize
              ),
              pageSize: pageSize,
              setPageSize: onSelectPage,
            }}
            share={
              <ShareModal channelId={channel?.id} workspaceId={workspaceId} />
            }
            extraJSXElements={[
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  height: 35,
                }}
              >
                {OPTIONS.filter((item) => {
                  if (
                    loggedInUser === 'distributor' &&
                    item.value === 'customers'
                  ) {
                    return false;
                  }
                  return true;
                }).map(({ value, label }) => (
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
            extraMessage={`  Members (${
              teamMemberResponse?.data?.length ?? 0
            })`}
          />
          <AppliedSmartFilterView />
        </div>
        {customersResponse?.isLoading ||
        customerFiltersResponse?.isLoading ||
        teamMemberResponse?.isLoading ? (
          <View
            // @ts-ignore
            style={{ height: '75vh' }}
          >
            <TableSkeleton columnCount={4} />
          </View>
        ) : (selectedType === 'customers' &&
            _.isEmpty(filteredCustomersList)) ||
          (selectedType === 'teamMembers' && _.isEmpty(filteredTeamMembers)) ? (
          <View
            // @ts-ignore
            style={{ height: '72vh', ...globalStyles.flexRowAlCenterJcCenter }}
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
              selectedType === 'customers'
                ? customersConfig
                : loggedInUser !== 'distributor'
                ? teamConfig
                : newTeamConfig
            }
            type={selectedType}
            customersList={filteredCustomersList ?? []}
            teamMemberList={filteredTeamMembers ?? []}
            channelMemberList={channelMemberList}
            setChannelMemberList={setChannelMemberList}
            setSelectedIds={setSelectedIds}
            selectedIds={selectedIds}
          />
        )}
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
                  members: [],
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
                      members: selectedIds.map((id) => ({
                        id: id,
                        role: 'member',
                      })),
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
