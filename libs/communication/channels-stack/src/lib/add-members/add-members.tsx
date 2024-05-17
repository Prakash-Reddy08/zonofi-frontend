import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  CustomerData,
  TeamMember,
  addListInputItems,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getCurrentChannel,
  getSearchKey,
  getUserData,
  getWorkspaceId,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetCustomerListSearchQuery,
  getConfigByTableKey,
  useGetLoggedInUserType,
  ListInputItemOptions,
  getSelectedFilterIds,
} from '@zonofi/seller-rtk-store';
import {
  ChannelTypeEnum,
  RadioButton,
  TableSkeleton,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useMemo } from 'react';
import { ShareModal } from '../share-modal/share-modal';
import { AddMembersTable } from './add-members-table';

interface AddMembersProps {
  variant: 'channel' | 'thread';
  selectedType: string;
  setSelectedType: (val: string) => void;
  selectedIds: string[];
  setSelectedIds: (val: string[]) => void;
  memberList: string[];
  setMemberList: (val: string[]) => void;
  onAddMember: (id: string) => void;
  onRemoveMember: (id: string) => void;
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

export const AddMembers: React.FC<AddMembersProps> = ({
  variant,
  selectedType,
  setSelectedType,
  selectedIds,
  setSelectedIds,
  memberList,
  setMemberList,
  onAddMember,
  onRemoveMember,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();

  const [isCustomPagination, setIsCustomPagination] = React.useState(false);
  const [pageNo, setPageNo] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(20);
  const [filteredCustomersList, setFilterdCustomersList] = React.useState<
    CustomerData[]
  >([]);
  const [filteredTeamMembers, setFilteredTeamMembers] = React.useState<
    TeamMember[]
  >([]);

  const [fetchCustomers, customersResponse] =
    useLazyGetCustomerListSearchQuery();
  const [fetchCustomerFilters, customerFiltersResponse] =
    useLazyGetCustomerListSearchQuery();
  const [fetchCities, citiesResponse] = useLazyGetCustomerListSearchQuery();
  const [fetchTeamMember, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();

  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const searchTerm = useAppSelector(getSearchKey);
  const user = useAppSelector(getUserData);
  const channel = useAppSelector(getCurrentChannel);
  const customersConfig = useAppSelector(getConfigByTableKey('commsCustomers'));
  const teamConfig = useAppSelector(getConfigByTableKey('commsTeamMembers'));

  const userId = user?.id;

  const { role, ...newTeamConfig } = teamConfig || {};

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

  React.useEffect(() => {
    return () => {
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };
  }, []);

  React.useEffect(() => {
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
        ? customerData?.filter((x) => memberList?.includes(x?.id))
        : customerData?.filter((x) => !memberList?.includes(x?.id));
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
  React.useEffect(() => {
    if (customerFiltersResponse?.data && customerFiltersResponse?.isSuccess) {
      if (searchTerm && searchTerm?.length > 1) {
        setFilterdCustomersList(customerFiltersResponse?.data?.customers ?? []);
      } else {
        setFilters(customerFiltersResponse?.data?.customers ?? []);
      }
    }
  }, [customerFiltersResponse]);

  React.useEffect(() => {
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

  React.useEffect(() => {
    if (selectedType === 'customers') {
      fetchCustomersList();
    } else if (selectedType === 'teamMembers') {
      fetchTeamMember({
        workspaceId: workspaceId,
        includeInactive: false,
        includePendingInvites: false,
      });
    }
  }, [workspaceId, memberList, selectedType, appliedFilters, pageNo, pageSize]);

  React.useEffect(() => {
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
        const data =
          teamMemberResponse?.data?.filter((i) => i?.userId !== userId) || [];
        setFilteredTeamMembers(data ?? []);
      }
    }
  }, [searchTerm]);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const requiredOptions = useMemo(
    () =>
      OPTIONS.filter((item) => {
        if (
          (loggedInUser === 'distributor' ||
            channel.type === ChannelTypeEnum.CUSTOMERTHREAD) &&
          item.value === 'customers'
        ) {
          return false;
        }
        return true;
      }),
    []
  );

  React.useEffect(() => {
    if (channel?.type === ChannelTypeEnum.CUSTOMERTHREAD) {
      setSelectedType('teamMembers');
    } else {
      setSelectedType('customers');
    }
  }, [channel]);

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flex1,
        ...globalStyles.flexColumn,
        borderRadius: 4,
        border: '1px solid #DFE0E0',
        ...(variant === 'channel' && { overflow: 'scroll' }),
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
              {requiredOptions.map(({ value, label }) => (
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
          extraMessage={`  Members (${teamMemberResponse?.data?.length ?? 0})`}
        />
        <AppliedSmartFilterView />
      </div>
      {customersResponse?.isLoading ||
      customerFiltersResponse?.isLoading ||
      teamMemberResponse?.isLoading ? (
        <div style={{ height: '75vh' }}>
          <TableSkeleton columnCount={4} />
        </div>
      ) : (selectedType === 'customers' && _.isEmpty(filteredCustomersList)) ||
        (selectedType === 'teamMembers' && _.isEmpty(filteredTeamMembers)) ? (
        <div
          style={{ height: '72vh', ...globalStyles.flexRowAlCenterJcCenter }}
        >
          <div
            style={{
              ...theme.fontConfig.regular,
              color: theme.text.primary,
              fontSize: 16,
            }}
          >
            No Results Found.
          </div>
        </div>
      ) : (
        <AddMembersTable
          // @ts-ignore
          columnConfig={
            selectedType === 'customers'
              ? customersConfig
              : loggedInUser !== 'distributor' && variant === 'channel'
              ? teamConfig
              : newTeamConfig
          }
          type={selectedType}
          customersList={filteredCustomersList ?? []}
          teamMemberList={filteredTeamMembers ?? []}
          memberList={memberList}
          setMemberList={setMemberList}
          setSelectedIds={setSelectedIds}
          selectedIds={selectedIds}
          variant={variant}
          onAddMember={onAddMember}
          onRemoveMember={onRemoveMember}
        />
      )}
    </div>
  );
};
