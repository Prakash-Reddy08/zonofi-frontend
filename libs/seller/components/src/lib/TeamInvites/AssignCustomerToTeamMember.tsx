import React from 'react';
import {
  AssignedCustomer,
  CustomerData,
  getAppliedFilters,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerListSearchQuery,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  AssignAction,
  InputItem,
  LinearGradientCard,
  ListInputItemOptions,
  StringInputItemOptions,
  TableSkeleton,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  AddMemberButton,
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
  HeaderFeatures,
  SearchCard,
  Z_PNGS,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface AssignCustomerToTeamMemberProps {
  teamMemberId: string;
  actionType?: 'Remove' | 'Assign';
  toggleAssignedCustomerToMemberAction: () => void;
  assignedCustomerList: any[];
  handlePostAction: () => void;
}

const customersColumnConfig = {
  customerName: {
    name: 'Customers',
    field: 'avatarNameStatus',
  },
  customerId: { name: 'Customer Id' },
  phone: { name: 'Phone' },
  state: { name: 'State' },
  action: {
    name: '',
    field: 'component',
  },
};

export const AssignCustomerToTeamMember: React.FC<
  AssignCustomerToTeamMemberProps
> = ({
  teamMemberId,
  actionType = 'Remove',
  toggleAssignedCustomerToMemberAction,
  assignedCustomerList,
  handlePostAction,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [fetchCustomers, customersResponse] = useLazyGetCustomerListQuery();
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [showSearchCard, setShowSearchCard] = React.useState(true);

  const appliedFilters = useAppSelector(getAppliedFilters);

  const [pageSize, setPageSize] = React.useState(20);
  const [pageNo, setPageNo] = React.useState(1);
  const searchTerm = useAppSelector(getSearchKey);
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const [isHovered, setIsHovered] = React.useState(false);
  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  const getCustomerData = async (eventType?: string) => {
    let payloadObj: any = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: pageNo,
      pageSize: pageSize,
    };

    const selectedCustomers: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.customers]?.filter(
        (x) => x.selected
      );
    const selectedRoutes: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
        (x) => x.selected
      );
    const selectedDivisions: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
        (x) => x.selected
      );
    const customerCode =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];
    if (customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }
    const mobileNumber =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];

    const statusCode: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.customerStatus
      ]?.filter((x) => x.selected);
    let isActive;
    let statusArray: boolean[] = [];
    statusCode?.forEach((x) => {
      if (x.value === 'Unlocked') {
        statusArray = [...statusArray, true];
      } else if (x.value === 'Locked') {
        statusArray = [...statusArray, false];
      }
    });
    const onBoardingStatus: InputItem[] =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.onboardingStatus
      ]?.filter((x) => x.selected);
    let onboardingStatus;
    onBoardingStatus?.forEach((x) => {
      if (x.value === 'Not Invited') {
        onboardingStatus = 'N';
      } else if (x.value === 'Invited') {
        onboardingStatus = 'P';
      } else if (x.value === 'Accepted') {
        onboardingStatus = 'A';
      }
    });
    if (statusArray?.length > 0) {
      const regexPattern = new RegExp('true');
      isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectedCustomers?.length > 0) {
      payloadObj = {
        ...payloadObj,
        inviteIds: selectedCustomers.map((x) => x.id),
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }

    if (mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }
    if (searchTerm?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: searchTerm };
    }
    if (statusArray?.length > 0) {
      payloadObj = { ...payloadObj, isActive };
    }
    if (onboardingStatus) {
      payloadObj = { ...payloadObj, onboardingStatus };
    }

    const fetch =
      eventType === 'searchTerm' ? fetchCustomerSearchList : fetchCustomers;
    await fetch(payloadObj);
  };
  const renderSearchCard = (item: CustomerData, searchKey: string) => {
    const text = item.isActive === 1 ? 'UNLOCKED' : 'LOCKED';
    const iconName = item.isActive === 1 ? 'unlock' : 'lock';
    const color = item.isActive === 1 ? '#00C17F' : '#C93532';
    const getTag = (text: any, Icon?: JSX.Element, type?: boolean) => {
      return (
        <View
          style={{
            borderRadius: 2,
            flexDirection: 'row',
            justifyContent: 'space-around',
            alignItems: 'center',
            backgroundColor: type
              ? 'rgba(100, 230, 186, 0.1)'
              : 'rgba(232, 91, 73, 0.1)',
            width: 75,
            height: 18,
            zIndex: 99999,
            position: 'relative',
          }}
        >
          {Icon}
          <Text
            style={{
              fontSize: 10,
              color: color,
            }}
            numberOfLines={2}
            ellipsizeMode="tail"
          >
            {text}
          </Text>
        </View>
      );
    };
    return (
      <SearchCard
        left={
          <View style={{ height: 51 }}>
            <Text
              style={{
                fontSize: 16,
                paddingBottom: 8,
                color: theme.text.primary,
                fontWeight: '600',
                height: 20,
                marginTop: -4,
              }}
            >
              {item.companyName}
            </Text>
            <View style={{ flexDirection: 'row', marginVertical: 5 }}>
              {getTag(
                text,
                <Icon
                  type={'evilicon'}
                  name={iconName}
                  size={14}
                  color={color}
                />,
                item.isActive === 1 ? true : false
              )}
            </View>
            <Text
              style={{
                fontSize: 12,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
              }}
            >{`${item?.customerCode ?? ''} | Mobile: ${
              item?.mobile ?? ''
            } | City: ${item?.cityName ?? ''}`}</Text>
          </View>
        }
      />
    );
  };
  const handleKeyEnter = () => {
    setShowSearchCard(false);
    getCustomerData('keyEnter');
  };

  React.useEffect(() => {
    if (searchTerm) {
      getCustomerData('searchTerm');
    } else {
      getCustomerData();
    }
  }, [searchTerm, appliedFilters, pageNo, pageSize]);

  const getRowCellDataMap = (customers: CustomerData[]) =>
    customers.map((item: CustomerData) => {
      return {
        customerName: {
          companyName: item?.name ?? '',
          profilePic: item?.profilePic,
          onClick: () => {},
          textOverflowLimit: 40,
          isHyperLink: false,
        },
        customerId: item?.customerCode ?? '',
        phone: item?.phone ? item.phone.slice(1) : '',
        // @ts-ignore
        state: item?.stateName ?? item?.state ?? '',
        action: (
          <AddMemberButton
            fetchAllList={getCustomerData}
            handlePostAction={handlePostAction}
            type={AssignAction.TO_TEAM_MEMBER}
            customerId={item.id}
            teamMemberId={teamMemberId}
            actionType={
              actionType === 'Remove'
                ? 'Remove'
                : item.teamCustomers?.find(
                    (customer) => customer.id == teamMemberId
                  )
                ? 'Delete'
                : 'Add'
            }
          />
        ),
      };
    });

  const data = React.useMemo(
    () =>
      (actionType === 'Remove'
        ? assignedCustomerList
        : customersResponse?.data?.customers) ?? [],
    [actionType, assignedCustomerList, customersResponse]
  );

  // @ts-ignore
  const addActionTableConfig = useReactTableCell(customersColumnConfig);
  const rightActions: HeaderFeatures[] =
    actionType === 'Assign' ? ['search', 'filter', 'pagination'] : ['other'];
  const leftActions: HeaderFeatures[] =
    actionType === 'Assign' ? [] : ['heading'];
  return (
    <LinearGradientCard
      cardStyle={{
        flex: 1,
        borderRadius: 4,
        borderColor: colors.chineseWhite.primary,
        borderWidth: 1,
      }}
    >
      <View style={{ paddingVertical: 6 }}>
        <CustomHeader
          left={leftActions}
          right={rightActions}
          heading={{
            fontSize: 16,
            text: 'Assigned Customers',
          }}
          headingStyle={{
            paddingLeft: 10,
          }}
          pagination={{
            startRecord: customersResponse.data?.startRecord,
            endRecord: customersResponse.data?.endRecord,
            totalRecords: customersResponse.data?.totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(customersResponse.data?.totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.divisions,
              ListInputItemOptions.groups,
              ListInputItemOptions.customerStatus,
              ListInputItemOptions.onboardingStatus,
            ],
            stringInputItemOptions: [
              StringInputItemOptions.customerCode,
              StringInputItemOptions.mobileNumber,
            ],
          }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            searchData: customerSearchListRes?.data?.customers ?? [],
            showSearchCard: showSearchCard,
            isLoading: customerSearchListRes?.isLoading,
            placeholderText:
              'Search by Customer Name, Customer Code, Mobile Number',
          }}
          extraJSXElements={[
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                borderColor: isHovered ? theme.secondary : 'transparent',
                backgroundColor: isHovered ? colors.aliceBlue.color : undefined,
                borderWidth: 1,
                borderRadius: 4,
                borderStyle: 'solid',
                marginInline: 2,
                padding: 8,
                gap: 2,
                cursor: 'pointer',
              }}
              onMouseEnter={handlePressIn}
              onMouseLeave={handlePressOut}
              onClick={() => {
                if (actionType === 'Remove') {
                  toggleAssignedCustomerToMemberAction();
                }
              }}
            >
              <Icon
                type={'font-awesome'}
                name={'plus'}
                color={theme.secondary}
              />{' '}
              <Text
                style={{
                  color: theme.secondary,
                  ...theme.fontConfig.semiBold,
                  fontSize: 16,
                }}
              >
                Assign Customers
              </Text>
            </div>,
          ]}
        />
      </View>
      <AppliedSmartFilterView />

      <AllInclusiveTable
        data={getRowCellDataMap(data ?? [])}
        columns={addActionTableConfig}
        tableContainerStyles={{
          zIndex: -1,
        }}
      />
      {actionType === 'Remove' && data?.length === 0 && (
        <EmptyView
          subHeader={''}
          image={Z_PNGS.PeopleGray}
          header={'No Customer Assigned'}
        />
      )}
    </LinearGradientCard>
  );
};
